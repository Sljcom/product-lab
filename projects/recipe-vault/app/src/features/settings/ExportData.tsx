import { useState, useCallback } from 'react';
import { Download, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import * as db from '@/lib/db';

export function ExportData() {
  const [exported, setExported] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleExport = useCallback(async () => {
    setExporting(true);
    try {
      const recipes = await db.getAllRecipes();
      const mealPlans = await db.getUserMealPlans();

      const data = {
        exportedAt: new Date().toISOString(),
        version: 1,
        recipes,
        mealPlans,
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `recipevault-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExported(true);
      setTimeout(() => setExported(false), 2500);
    } finally {
      setExporting(false);
    }
  }, []);

  return (
    <Button
      variant="secondary"
      onClick={handleExport}
      disabled={exporting}
    >
      {exported ? (
        <>
          <Check size={16} />
          Exported!
        </>
      ) : (
        <>
          <Download size={16} />
          Export All Data
        </>
      )}
    </Button>
  );
}
