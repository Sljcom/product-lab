import { useState } from 'react'
import { Users, Crown, Eye, HeartHandshake, ChevronDown, UserMinus } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Avatar } from '@/components/Avatar'
import { Button } from '@/components/Button'
import { useCircleMembers, useMyRole } from '@/hooks/useCircle'
import { useAuthStore } from '@/stores/useAuthStore'
import { supabase } from '@/lib/supabase'
import { ROLE_LABELS } from '@/lib/constants'
import type { MemberRole } from '@/types/database'

const ROLE_OPTIONS: { value: MemberRole; label: string; icon: typeof Crown; description: string }[] = [
  { value: 'admin', label: 'Admin', icon: Crown, description: 'Full access — manage members, settings, and all data' },
  { value: 'caregiver', label: 'Caregiver', icon: HeartHandshake, description: 'Can log medications, add notes, tasks, and appointments' },
  { value: 'viewer', label: 'Viewer', icon: Eye, description: 'Read-only — can view activity but not make changes' },
]

function RoleIcon({ role }: { role: MemberRole }) {
  const iconClass = {
    admin: 'text-amber-600',
    caregiver: 'text-teal-600',
    viewer: 'text-stone-400',
  }[role]

  const Icon = {
    admin: Crown,
    caregiver: HeartHandshake,
    viewer: Eye,
  }[role]

  return <Icon size={14} className={iconClass} />
}

export function CircleMembersPanel({ onBack }: { onBack: () => void }) {
  const { user } = useAuthStore()
  const { data: members = [], isLoading } = useCircleMembers()
  const { data: myRole } = useMyRole()
  const queryClient = useQueryClient()
  const isAdmin = myRole === 'admin'

  const [editingMemberId, setEditingMemberId] = useState<string | null>(null)
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null)

  const updateRole = useMutation({
    mutationFn: async ({ memberId, role }: { memberId: string; role: MemberRole }) => {
      const { error } = await supabase
        .from('circle_members')
        .update({ role })
        .eq('id', memberId)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['circle-members'] })
      setEditingMemberId(null)
    },
  })

  const removeMember = useMutation({
    mutationFn: async (memberId: string) => {
      const { error } = await supabase
        .from('circle_members')
        .delete()
        .eq('id', memberId)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['circle-members'] })
      setConfirmRemoveId(null)
    },
  })

  const adminCount = members.filter((m) => m.role === 'admin').length

  return (
    <div className="space-y-4">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Settings
      </button>

      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-teal-50 p-2.5">
          <Users size={20} className="text-teal-600" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-stone-900">Circle Members</h2>
          <p className="text-sm text-stone-500">
            {members.length} member{members.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse rounded-xl border border-stone-100 bg-white p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-stone-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-32 rounded bg-stone-200" />
                  <div className="h-3 w-20 rounded bg-stone-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {members.map((member) => {
            const isMe = member.user_id === user?.id
            const isEditing = editingMemberId === member.id
            const isConfirmingRemove = confirmRemoveId === member.id
            const canChangeRole = isAdmin && !isMe
            const canRemove = isAdmin && !isMe
            const isLastAdmin = member.role === 'admin' && adminCount <= 1

            return (
              <div
                key={member.id}
                className="rounded-xl border border-stone-200 bg-white p-4 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Avatar
                    name={member.profile?.full_name || 'Member'}
                    imageUrl={member.profile?.avatar_url}
                    size="md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-stone-800 truncate">
                        {member.profile?.full_name || 'Unknown'}
                      </p>
                      {isMe && (
                        <span className="shrink-0 rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700">
                          You
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <RoleIcon role={member.role} />
                      <span className="text-sm text-stone-500">{ROLE_LABELS[member.role]}</span>
                    </div>
                  </div>

                  {canChangeRole && (
                    <button
                      onClick={() => setEditingMemberId(isEditing ? null : member.id)}
                      className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-600 transition-colors"
                      aria-label="Change role"
                    >
                      <ChevronDown size={16} className={isEditing ? 'rotate-180 transition-transform' : 'transition-transform'} />
                    </button>
                  )}
                </div>

                {/* Role editing dropdown */}
                {isEditing && canChangeRole && (
                  <div className="mt-3 border-t border-stone-100 pt-3 space-y-1.5">
                    <p className="text-xs font-medium uppercase tracking-wider text-stone-400 mb-2">Change Role</p>
                    {ROLE_OPTIONS.map((opt) => {
                      const isCurrentRole = member.role === opt.value
                      return (
                        <button
                          key={opt.value}
                          disabled={isCurrentRole || updateRole.isPending}
                          onClick={() => updateRole.mutate({ memberId: member.id, role: opt.value })}
                          className={`w-full flex items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                            isCurrentRole
                              ? 'bg-teal-50 border border-teal-200'
                              : 'hover:bg-stone-50 border border-transparent'
                          }`}
                        >
                          <opt.icon size={16} className={isCurrentRole ? 'text-teal-600 mt-0.5' : 'text-stone-400 mt-0.5'} />
                          <div>
                            <p className={`text-sm font-medium ${isCurrentRole ? 'text-teal-700' : 'text-stone-700'}`}>
                              {opt.label}
                              {isCurrentRole && <span className="ml-1.5 text-xs text-teal-500">(Current)</span>}
                            </p>
                            <p className="text-xs text-stone-500">{opt.description}</p>
                          </div>
                        </button>
                      )
                    })}

                    {/* Remove member */}
                    {canRemove && (
                      <div className="pt-2 border-t border-stone-100 mt-2">
                        {isConfirmingRemove ? (
                          <div className="space-y-2">
                            <p className="text-sm text-red-600 font-medium">
                              Remove {member.profile?.full_name || 'this member'} from the circle?
                            </p>
                            <div className="flex gap-2">
                              <Button
                                variant="danger"
                                size="sm"
                                loading={removeMember.isPending}
                                onClick={() => removeMember.mutate(member.id)}
                              >
                                Remove
                              </Button>
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => setConfirmRemoveId(null)}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfirmRemoveId(member.id)}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <UserMinus size={16} />
                            Remove from Circle
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Warning if last admin */}
                {isMe && isLastAdmin && (
                  <p className="mt-2 text-xs text-amber-600 border-t border-stone-100 pt-2">
                    You are the only admin. Promote another member before leaving.
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
