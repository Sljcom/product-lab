import 'package:flutter/material.dart';
import 'package:pantrypal/core/theme/app_colors.dart';
import 'package:pantrypal/core/utils/date_utils.dart';

class ExpiryBadge extends StatelessWidget {
  final DateTime? expiryDate;

  const ExpiryBadge({super.key, required this.expiryDate});

  @override
  Widget build(BuildContext context) {
    final status = ExpiryDateUtils.getStatus(expiryDate);
    final label = ExpiryDateUtils.expiryLabel(expiryDate);

    if (status == ExpiryStatus.noDate) {
      return const SizedBox.shrink();
    }

    final color = switch (status) {
      ExpiryStatus.fresh => AppColors.expiryGreen,
      ExpiryStatus.warning => AppColors.expiryYellow,
      ExpiryStatus.urgent => AppColors.expiryRed,
      ExpiryStatus.expired => AppColors.expiryGray,
      ExpiryStatus.noDate => AppColors.expiryGray,
    };

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: color.withOpacity(0.15),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: color.withOpacity(0.4)),
      ),
      child: Text(
        label,
        style: TextStyle(
          color: color,
          fontSize: 11,
          fontWeight: FontWeight.w600,
        ),
      ),
    );
  }
}
