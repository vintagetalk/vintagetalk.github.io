/* Embed this module in the owner workroom; it never contacts remote FTP itself. */
(function (root) {
  'use strict';
  const HOST_ORIGIN = 'https://vintagetalk.github.io';
  const LOCAL_RPC = 'http://127.0.0.1:47816/rpc';
  const OPS = new Set(['status', 'configure', 'scan', 'plan', 'items', 'prepare', 'execute', 'restore', 'reconcile', 'cancel', 'chooseBackup', 'history', 'historyDetail', 'dailySettings', 'dailyPlan', 'dailyItems', 'dailyPrepare', 'dailyExecute']);
  const SAFE_ERRORS = {"another_job_is_running": "\uc774 \uc1fc\ud551\ubab0\uc5d0\uc11c \uc774\ubbf8 \uc791\uc5c5 \uc911\uc785\ub2c8\ub2e4. \uc644\ub8cc \ub610\ub294 \uc911\uc9c0 \uacb0\uacfc\ub97c \ud655\uc778\ud558\uc138\uc694.", "another_mall_cleanup_or_restore_is_running": "\uc774 \uc1fc\ud551\ubab0\uc758 \uc774\uc804 \uc0ad\uc81c\u00b7\ubcf5\uc6d0 \uc791\uc5c5\uc744 \ubcf4\ud638\ud558\ub294 \uc7a0\uae08\uc774 \ub0a8\uc544 \uc788\uc2b5\ub2c8\ub2e4. \uc7a0\uae08\uc744 \uac15\uc81c\ub85c \ud480\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.", "backup_changed_before_restore": "\ubc31\uc5c5 \ub0b4\uc6a9\uc774 \ub2ec\ub77c\uc838 \ubcf5\uc6d0\ud558\uc9c0 \uc54a\uace0 \uba48\ucdc4\uc2b5\ub2c8\ub2e4.", "backup_content_mismatch": "\ubc31\uc5c5 \ub0b4\uc6a9\uc774 \uc6d0\ubcf8 \uc815\ubcf4\uc640 \ub2e4\ub985\ub2c8\ub2e4. \uc0ad\uc81c\ub97c \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "backup_disk_full": "\ubc31\uc5c5 \ud3f4\ub354\uc758 \uc5ec\uc720 \uacf5\uac04\uc774 \ubd80\uc871\ud569\ub2c8\ub2e4. \ub2e4\ub978 \ud3f4\ub354\ub97c \uc120\ud0dd\ud558\uc138\uc694.", "backup_manifest_content_mismatch": "\ubcf5\uc6d0 \uc790\ub8cc\uc640 \ubc31\uc5c5 \ud30c\uc77c \ub0b4\uc6a9\uc774 \ub2ec\ub77c \uc791\uc5c5\uc744 \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "backup_manifest_digest_mismatch": "\ubcf5\uc6d0 \uc790\ub8cc\uc758 \uac80\uc99d\uac12\uc774 \ub2ec\ub77c \uc791\uc5c5\uc744 \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "backup_manifest_execution_mismatch": "\ubcf5\uc6d0 \uc790\ub8cc\uac00 \ud604\uc7ac \ud30c\uc77c \ubaa9\ub85d\uacfc \ub2ec\ub77c \uc791\uc5c5\uc744 \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "backup_readback_failed": "\ubc31\uc5c5 \ud30c\uc77c\uc744 \ub2e4\uc2dc \uc77d\uc5b4 \ud655\uc778\ud558\uc9c0 \ubabb\ud574 \uba48\ucdc4\uc2b5\ub2c8\ub2e4.", "cancelled": "\uc791\uc5c5\uc744 \uc911\uc9c0\ud588\uc2b5\ub2c8\ub2e4. \uc774\ubbf8 \ucc98\ub9ac\ud55c \ud30c\uc77c\uc740 \uae30\ub85d\uc5d0\uc11c \ud655\uc778\ud558\uc138\uc694.", "confirmation_mismatch": "\ucd5c\uc885 \ud655\uc778\ud55c \ud30c\uc77c \ubaa9\ub85d \ub610\ub294 \ud655\uc778 \ubb38\uad6c\uac00 \uc77c\uce58\ud558\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.", "current_reference_found": "\ud604\uc7ac \uc0c1\ud488\uc5d0\uc11c \uc0ac\uc6a9\ud558\ub294 \uc0ac\uc9c4\uc73c\ub85c \ud655\uc778\ub418\uc5b4 \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "daily_accounting_mismatch": "\uc624\ub298 \uc0ac\uc6a9\ub7c9 \uae30\ub85d\uc774 \ub9de\uc9c0 \uc54a\uc544 \uc791\uc5c5\uc744 \uba48\ucdc4\uc2b5\ub2c8\ub2e4. \uae30\ub85d \ud655\uc778\uc774 \ud544\uc694\ud569\ub2c8\ub2e4.", "daily_budget_exceeded": "\uc624\ub298 \ub0a8\uc740 \uc0ad\uc81c \uc6a9\ub7c9\ubcf4\ub2e4 \ub9ce\uc2b5\ub2c8\ub2e4. \uc124\uc815\uacfc \uc624\ub298 \uc0ac\uc6a9\ub7c9\uc744 \ud655\uc778\ud558\uc138\uc694.", "daily_clock_rollback": "PC \ub0a0\uc9dc\uac00 \uc774\uc804 \ub0a0\uc9dc\ub85c \ubc14\ub00c\uc5b4 \uc0ad\uc81c\ub97c \uba48\ucdc4\uc2b5\ub2c8\ub2e4. \ub0a0\uc9dc\uc640 \uc791\uc5c5 \uae30\ub85d\uc744 \ud655\uc778\ud558\uc138\uc694.", "daily_confirmation_required": "\uc624\ub298 \uacc4\ud68d\uc758 \ub0a0\uc9dc\u00b7\ud55c\ub3c4\u00b7\uc804\uccb4 \ubaa9\ub85d\uc5d0 \ub300\ud55c \ucd5c\uc885 \ud655\uc778\uc774 \ud544\uc694\ud569\ub2c8\ub2e4.", "daily_date_changed": "\ud55c\uad6d \ub0a0\uc9dc\uac00 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \uc0c8 \ub0a0\uc9dc\uc758 \ubaa9\ub85d\uc744 \ub2e4\uc2dc \ud655\uc778\ud558\uc138\uc694.", "daily_day_changed": "\ud55c\uad6d \ub0a0\uc9dc\uac00 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \uc0c8 \ub0a0\uc9dc\uc758 \ubaa9\ub85d\uc744 \ub2e4\uc2dc \ud655\uc778\ud558\uc138\uc694.", "daily_execution_already_attempted": "\uc774\ubbf8 \uc811\uc218\ud55c \uc0ad\uc81c \uc694\uccad\uc785\ub2c8\ub2e4. \ub2e4\uc2dc \ubcf4\ub0b4\uc9c0 \uc54a\uace0 \uae30\ub85d\uc744 \ud655\uc778\ud569\ub2c8\ub2e4.", "daily_execution_mismatch": "\uc624\ub298 \uacc4\ud68d\uc758 \ub0a0\uc9dc\u00b7\ud55c\ub3c4\u00b7\uc804\uccb4 \ubaa9\ub85d\uc5d0 \ub300\ud55c \ucd5c\uc885 \ud655\uc778\uc774 \ud544\uc694\ud569\ub2c8\ub2e4.", "daily_invalid_limit": "\uc77c\uc77c \ud55c\ub3c4\ub294 1GB \ub610\ub294 10~100GB\uc758 10GB \ub2e8\uc704\ub85c \uc120\ud0dd\ud558\uc138\uc694.", "daily_invalid_page": "\uac80\uc0c9 \ub610\ub294 \ud398\uc774\uc9c0 \uc870\uac74\uc774 \uc62c\ubc14\ub974\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.", "daily_limit_below_committed_bytes": "\uc774\ubbf8 \uc0ac\uc6a9\u00b7\uc608\uc57d\ud55c \uc6a9\ub7c9\ubcf4\ub2e4 \ub0ae\uac8c \ubc14\uafc0 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.", "daily_limit_changed": "\uc77c\uc77c \ud55c\ub3c4\uac00 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \uc624\ub298 \uacc4\ud68d\uc744 \uc0c8\ub85c \ud655\uc778\ud558\uc138\uc694.", "daily_limit_exceeded": "\uc624\ub298 \ub0a8\uc740 \uc0ad\uc81c \uc6a9\ub7c9\ubcf4\ub2e4 \ub9ce\uc2b5\ub2c8\ub2e4. \uc124\uc815\uacfc \uc624\ub298 \uc0ac\uc6a9\ub7c9\uc744 \ud655\uc778\ud558\uc138\uc694.", "daily_plan_cancelled": "\uc624\ub298 \ubaa9\ub85d \ub9cc\ub4e4\uae30\ub97c \ucde8\uc18c\ud588\uc2b5\ub2c8\ub2e4. \uc0ac\uc9c4\uc740 \uc0ad\uc81c\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4.", "daily_plan_digest_mismatch": "\uc624\ub298 \uacc4\ud68d\uc774\ub098 \uc124\uc815\uc774 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \uc0c8 \ubaa9\ub85d\uc744 \ub2e4\uc2dc \ud655\uc778\ud558\uc138\uc694.", "daily_plan_empty": "\ucd5c\ucd08 \ub4f1\ub85d\uc77c \uadfc\uac70\uac00 \ud655\uc778\ub418\uace0 \uc624\ub298 \ud55c\ub3c4\uc5d0 \ub4e4\uc5b4\uac00\ub294 \uc0ad\uc81c \ud6c4\ubcf4\uac00 \uc5c6\uc2b5\ub2c8\ub2e4.", "daily_plan_expired": "\ud55c\uad6d \ub0a0\uc9dc\uac00 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \uc0c8 \ub0a0\uc9dc\uc758 \ubaa9\ub85d\uc744 \ub2e4\uc2dc \ud655\uc778\ud558\uc138\uc694.", "daily_plan_mismatch": "\uc624\ub298 \uacc4\ud68d\uc774\ub098 \uc124\uc815\uc774 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \uc0c8 \ubaa9\ub85d\uc744 \ub2e4\uc2dc \ud655\uc778\ud558\uc138\uc694.", "daily_plan_not_ready": "\ucd5c\ucd08 \ub4f1\ub85d\uc77c \uadfc\uac70\uac00 \ud655\uc778\ub418\uace0 \uc624\ub298 \ud55c\ub3c4\uc5d0 \ub4e4\uc5b4\uac00\ub294 \uc0ad\uc81c \ud6c4\ubcf4\uac00 \uc5c6\uc2b5\ub2c8\ub2e4.", "daily_plan_required": "\uc624\ub298 \uacc4\ud68d\uc744 \uba3c\uc800 \ub9cc\ub4e4\uace0 \uc804\uccb4 \ubaa9\ub85d\uc744 \ud655\uc778\ud558\uc138\uc694.", "daily_registration_changed": "\uc0c1\ud488 \ucd5c\ucd08 \ub4f1\ub85d\uc77c \uadfc\uac70\uac00 \ubc14\ub00c\uc5b4 \uc0ad\uc81c\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4. \uc0c8 \uacc4\ud68d\uc744 \ud655\uc778\ud558\uc138\uc694.", "daily_reservation_inactive": "\uc624\ub298 \uc6a9\ub7c9 \uc608\uc57d\uc774 \uc720\ud6a8\ud558\uc9c0 \uc54a\uc544 \uc0ad\uc81c\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4. \uae30\ub85d\uc744 \ud655\uc778\ud558\uc138\uc694.", "daily_reservation_required": "\uc624\ub298 \uc6a9\ub7c9 \uc608\uc57d\uc774 \uc5c6\uc5b4 \uc0ad\uc81c\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4. \ub2e4\uc2dc \uc900\ube44\ud558\uc138\uc694.", "daily_review_required": "\uc624\ub298 \uc0ad\uc81c\ud560 \uc804\uccb4 \ubaa9\ub85d\uc744 \ud655\uc778\ud55c \ub4a4 \uac80\ud1a0 \ud655\uc778\uc744 \uccb4\ud06c\ud558\uc138\uc694.", "daily_settings_changed": "\uc77c\uc77c \ud55c\ub3c4\uac00 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \uc624\ub298 \uacc4\ud68d\uc744 \uc0c8\ub85c \ud655\uc778\ud558\uc138\uc694.", "daily_settings_invalid": "\uc77c\uc77c \ud55c\ub3c4\ub294 1GB \ub610\ub294 10~100GB\uc758 10GB \ub2e8\uc704\ub85c \uc120\ud0dd\ud558\uc138\uc694.", "daily_source_plan_digest_mismatch": "\uc624\ub298 \uacc4\ud68d\uc774\ub098 \uc124\uc815\uc774 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \uc0c8 \ubaa9\ub85d\uc744 \ub2e4\uc2dc \ud655\uc778\ud558\uc138\uc694.", "daily_transaction_in_progress": "\uc774 PC\uc758 \uc791\uc5c5 \uae30\ub85d\uc744 \ucc98\ub9ac \uc911\uc785\ub2c8\ub2e4. \uc0c1\ud0dc\ub97c \ud655\uc778\ud55c \ub4a4 \ub2e4\uc2dc \uc9c4\ud589\ud558\uc138\uc694.", "daily_unknown_plan": "\uc624\ub298 \uacc4\ud68d\uc744 \uba3c\uc800 \ub9cc\ub4e4\uace0 \uc804\uccb4 \ubaa9\ub85d\uc744 \ud655\uc778\ud558\uc138\uc694.", "execution_already_submitted": "\uc774\ubbf8 \uc811\uc218\ud55c \uc0ad\uc81c \uc694\uccad\uc785\ub2c8\ub2e4. \ub2e4\uc2dc \ubcf4\ub0b4\uc9c0 \uc54a\uace0 \uae30\ub85d\uc744 \ud655\uc778\ud569\ub2c8\ub2e4.", "execution_is_already_running": "\uc774 \uc0ad\uc81c \uc791\uc5c5\uc758 \ubcf4\ud638 \uc7a0\uae08\uc774 \ub0a8\uc544 \uc788\uc2b5\ub2c8\ub2e4. \uc7a0\uae08\uc744 \uac15\uc81c\ub85c \ud480\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.", "explicit_read_only_reconciliation_required": "\uc774 \uc1fc\ud551\ubab0\uc758 \uae30\ub85d\uc5d0\uc11c \uc77d\uae30 \uc804\uc6a9 \uc7ac\ud655\uc778\uc744 \ub20c\ub7ec \uc8fc\uc138\uc694.", "explicit_restore_required": "\uc774 \uc1fc\ud551\ubab0\uc758 \ubcf5\uc6d0\ud560 \uae30\ub85d\uacfc \ub36e\uc5b4\uc4f0\uc9c0 \uc54a\uc74c \ud655\uc778\uc774 \ud544\uc694\ud569\ub2c8\ub2e4.", "file_referenced_by_current_product": "\ud604\uc7ac \uc0c1\ud488\uc5d0\uc11c \uc0ac\uc6a9\ud558\ub294 \uc0ac\uc9c4\uc73c\ub85c \ud655\uc778\ub418\uc5b4 \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "fresh_complete_scan_required": "\uc804\uccb4 \uc870\uc0ac\ub97c \ub2e4\uc2dc \ub9c8\uce5c \ub4a4 \uc0ad\uc81c \uc900\ube44\ub97c \uc9c4\ud589\ud558\uc138\uc694.", "fresh_preparation_and_idle_confirmation_required": "\ucd5c\uc885 \ud655\uc778\uc774 \ub9cc\ub8cc\ub410\uac70\ub098 \uc791\uc5c5 \uc911\uc9c0 \ud655\uc778\uc774 \uc5c6\uc2b5\ub2c8\ub2e4. \ub2e4\uc2dc \uc900\ube44\ud558\uc138\uc694.", "ftp_connection_check_failed": "FTP \uc5f0\uacb0 \ub610\ub294 \uc0ac\uc9c4 \ud3f4\ub354\ub97c \ud655\uc778\ud558\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \uc5f0\uacb0 \uc815\ubcf4\ub97c \ud655\uc778\ud55c \ub4a4 \ub2e4\uc2dc \uc870\uc0ac\ud558\uc138\uc694.", "historical_owner_still_exists": "\uc5f0\uacb0\ub410\ub358 \uc0c1\ud488\uc774 \ud604\uc7ac\ub3c4 \uc788\uc5b4 \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "incomplete_current_catalog": "\ud604\uc7ac \uc804\uccb4 \uc0c1\ud488 \uc870\ud68c\uac00 \ub05d\ub098\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4. \uc0ad\uc81c\ud558\uc9c0 \uc54a\uace0 \uba48\ucdc4\uc2b5\ub2c8\ub2e4.", "invalid_item_request": "\uac80\uc0c9 \ub610\ub294 \ud398\uc774\uc9c0 \uc870\uac74\uc774 \uc62c\ubc14\ub974\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.", "invalid_request": "\uc694\uccad \ub0b4\uc6a9\uc774 \uc62c\ubc14\ub974\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4. \ud654\uba74\uc744 \uc0c8\ub85c \ud655\uc778\ud558\uc138\uc694.", "owner_connection_required": "\ub0b4 PC \uc5f0\uacb0\uc744 \ub2e4\uc2dc \ub20c\ub7ec \uc774 \uc1fc\ud551\ubab0\uc5d0 \uc5f0\uacb0\ud558\uc138\uc694.", "pending_upload_confirmation_required": "\uc5c5\ub85c\ub4dc\uc640 \uc0c1\ud488 \ub4f1\ub85d \uc791\uc5c5\uc774 \uba48\ucd98 \uc0c1\ud0dc\uc778\uc9c0 \uba3c\uc800 \ud655\uc778\ud558\uc138\uc694.", "plan_cancelled": "\uc870\uc0ac\ub97c \uc911\uc9c0\ud588\uc2b5\ub2c8\ub2e4. \uc0ad\uc81c\ub294 \uc2e4\ud589\ud558\uc9c0 \uc54a\uc558\uc2b5\ub2c8\ub2e4.", "plan_digest_mismatch": "\uc870\uc0ac \ub0b4\uc6a9\uc774 \ucd5c\uc885 \ud655\uc778\ud55c \ub0b4\uc6a9\uacfc \ub2ec\ub77c\uc84c\uc2b5\ub2c8\ub2e4. \ub2e4\uc2dc \uc870\uc0ac\ud558\uc138\uc694.", "prior_operation_requires_read_only_reconciliation": "\uc774\uc804 \uc791\uc5c5\uc758 \uc0ad\uc81c\u00b7\ubcf5\uc6d0 \uacb0\uacfc\uac00 \ubbf8\ud655\uc815\uc785\ub2c8\ub2e4. \uae30\ub85d\uc5d0\uc11c \uacb0\uacfc \uc7ac\ud655\uc778\uc744 \uba3c\uc800 \uc9c4\ud589\ud558\uc138\uc694.", "recovery_journal_unavailable": "\uc774\uc804 \uc791\uc5c5 \uae30\ub85d\uc744 \uc77d\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \uc0c8 \uc870\uc0ac\u00b7\uc0ad\uc81c \uc900\ube44\ub97c \uba48\ucd94\uace0 \uae30\ub85d\uc744 \ud655\uc778\ud558\uc138\uc694.", "remote_content_changed_after_backup": "\ubc31\uc5c5 \ub4a4 \uc6d0\ubcf8 \ub0b4\uc6a9\uc774 \ubc14\ub00c\uc5b4 \uc0ad\uc81c\ub97c \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "remote_file_changed_or_missing": "\uc870\uc0ac \ub4a4 \uc0ac\uc9c4\uc774 \ubc14\ub00c\uac70\ub098 \uc0ac\ub77c\uc838 \uc0ad\uc81c\ub97c \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "remote_metadata_changed_after_backup": "\ubc31\uc5c5 \ub4a4 \uc6d0\ubcf8 \uc815\ubcf4\uac00 \ubc14\ub00c\uc5b4 \uc0ad\uc81c\ub97c \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "response_too_large": "\uc870\ud68c \uacb0\uacfc\uac00 \ub108\ubb34 \ud07d\ub2c8\ub2e4. \ud398\uc774\uc9c0 \uc218\ub97c \uc904\uc5ec \ub2e4\uc2dc \uc870\ud68c\ud558\uc138\uc694.", "restore_would_overwrite_existing_file": "\uc6d0\ub798 \uacbd\ub85c\uc5d0 \ud30c\uc77c\uc774 \uc788\uc2b5\ub2c8\ub2e4. \ub36e\uc5b4\uc4f0\uc9c0 \uc54a\uace0 \ubcf5\uc6d0\uc744 \uba48\ucdc4\uc2b5\ub2c8\ub2e4.", "select_1_to_20_exact_files": "\uc0ad\uc81c \ud6c4\ubcf4 \uc0ac\uc9c4\uc744 1~20\uac1c\ub9cc \uc120\ud0dd\ud558\uc138\uc694.", "selection_contains_non_candidate": "\uc120\ud0dd\ud55c \uc0ac\uc9c4\uc5d0 \ubcf4\ud638\u00b7\ubcf4\ub958 \ud56d\ubaa9\uc774 \ud3ec\ud568\ub418\uc5b4 \uc788\uc2b5\ub2c8\ub2e4.", "selection_not_candidate": "\uc120\ud0dd\ud55c \uc0ac\uc9c4\uc5d0 \ubcf4\ud638\u00b7\ubcf4\ub958 \ud56d\ubaa9\uc774 \ud3ec\ud568\ub418\uc5b4 \uc788\uc2b5\ub2c8\ub2e4.", "stale_job": "\uc870\uc0ac\uac00 \ubc14\ub00c\uc5c8\uc2b5\ub2c8\ub2e4. \ud604\uc7ac \uc870\uc0ac \uacb0\uacfc\uc5d0\uc11c \ub2e4\uc2dc \uc120\ud0dd\ud558\uc138\uc694.", "stale_report": "\ub0b4\ubcf4\ub0b4\uae30 \uae30\uc900\uc774 \ubc14\ub00c\uc5c8\uac70\ub098 \ub9cc\ub8cc\ub410\uc2b5\ub2c8\ub2e4. \ucc98\uc74c\ubd80\ud130 \ub2e4\uc2dc \ub0b4\ub824\ubc1b\uc73c\uc138\uc694.", "stored_backup_changed": "\ubcf4\uad00\ub41c \ubc31\uc5c5 \ub0b4\uc6a9\uc774 \ub2ec\ub77c\uc838 \uc791\uc5c5\uc744 \ubcf4\ub958\ud588\uc2b5\ub2c8\ub2e4.", "unknown_execution": "\uc774 \uc1fc\ud551\ubab0\uc758 \uc791\uc5c5 \uae30\ub85d\uc744 \ucc3e\uc744 \uc218 \uc5c6\uc2b5\ub2c8\ub2e4.", "unknown_mall": "\uc1fc\ud551\ubab0\uc744 \ud655\uc778\ud558\uc138\uc694.", "use_selected_backup_folder": "\ud654\uba74\uc5d0\uc11c \ubc31\uc5c5 \ud3f4\ub354\ub97c \ub2e4\uc2dc \uc120\ud0dd\ud558\uc138\uc694."};
  const MALLS = new Set(['oldmarket', 'k2sun2000', 'korshin7', 'vintaku26']);
  const MAX_PAYLOAD = 128 * 1024, MAX_RESPONSE = 2 * 1024 * 1024, MAX_IDS = 20000, MAX_IN_FLIGHT = 4;
  function googleOrigin(value) {
    if (typeof value !== 'string') return false;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && url.origin === value && !url.username && !url.password && !url.port &&
        (url.hostname === 'script.google.com' || /^(?:[a-z0-9-]+\.)+googleusercontent\.com$/i.test(url.hostname));
    } catch (_) { return false; }
  }
  function ownerValue(getOwner) {
    try {
      const value = getOwner();
      return value === true || typeof value === 'string' && value.length > 0 && value.length <= 4096 ? value : null;
    } catch (_) { return null; }
  }
  function byteSize(value) { return new TextEncoder().encode(value).byteLength; }
  function installFtpCleanupBridge(options) {
    const nonce = options && options.nonce, getOwner = options && options.getOwner, frame = options && options.frame;
    if (!/^[0-9a-f]{32}$/.test(String(nonce || '')) || typeof getOwner !== 'function' || !frame ||
        !root.location || root.location.origin !== HOST_ORIGIN) throw new Error('FTP_BRIDGE_CONTEXT');
    const ids = new Set(), active = new Map();
    let closed = false;
    function frameReady() {
      if (frame.isConnected === false || !frame.contentWindow || typeof frame.src !== 'string') return false;
      try {
        const url = new URL(frame.src);
        return googleOrigin(url.origin) && url.searchParams.getAll('bridge').length === 1 && url.searchParams.get('bridge') === nonce;
      } catch (_) { return false; }
    }
    function reply(source, origin, id, ok, value) {
      if (closed) return;
      const data = { vt: 'ftpCleanupDone', bridge: nonce, id: id, ok: ok };
      if (ok) data.result = value;
      else data.error = { code: value, message: SAFE_ERRORS[value] || '요청을 완료하지 못했습니다. 연결과 현재 상태를 확인해 주세요.' };
      try { source.postMessage(data, origin); } catch (_) { /* Detached frame; never repeat an operation. */ }
    }
    async function receive(event) {
      const data = event && event.data;
      if (closed || !data || data.vt !== 'ftpCleanup' || data.bridge !== nonce || !googleOrigin(event.origin) ||
          !event.source || typeof event.source.postMessage !== 'function' || !frameReady()) return;
      if (typeof data.id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(data.id)) return;
      const id = data.id, source = event.source, origin = event.origin, owner = ownerValue(getOwner);
      if (!owner) { reply(source, origin, id, false, 'OWNER_REQUIRED'); return; }
      if (ids.has(id)) { reply(source, origin, id, false, 'DUPLICATE_REQUEST'); return; }
      if (ids.size >= MAX_IDS) { reply(source, origin, id, false, 'SESSION_LIMIT'); return; }
      ids.add(id);
      if (!OPS.has(data.op) || !data.payload || typeof data.payload !== 'object' || Array.isArray(data.payload) ||
          !MALLS.has(data.payload.mall)) { reply(source, origin, id, false, 'INVALID_REQUEST'); return; }
      let body;
      try {
        const payload = JSON.stringify(data.payload);
        if (byteSize(payload) > MAX_PAYLOAD) throw new Error('size');
        body = JSON.stringify({ op: data.op, payload: JSON.parse(payload) });
      } catch (_) { reply(source, origin, id, false, 'INVALID_PAYLOAD'); return; }
      if (active.size >= MAX_IN_FLIGHT) { reply(source, origin, id, false, 'BUSY'); return; }
      const controller = new AbortController();
      const timer = root.setTimeout(function () { controller.abort(); }, 45000);
      active.set(id, { controller: controller, timer: timer });
      try {
        const response = await root.fetch(LOCAL_RPC, {
          method: 'POST', mode: 'cors', credentials: 'omit', cache: 'no-store', redirect: 'error',
          headers: { 'Content-Type': 'application/json', 'X-VT-Session': nonce }, body: body, signal: controller.signal
        });
        if (!response || typeof response.ok !== 'boolean' || typeof response.text !== 'function') throw new Error('LOCAL_RESPONSE');
        const declared = response.headers && response.headers.get('Content-Length');
        if (declared && (!/^\d+$/.test(declared) || Number(declared) > MAX_RESPONSE)) throw new Error('LOCAL_RESPONSE');
        const text = await response.text();
        if (byteSize(text) > MAX_RESPONSE) throw new Error('LOCAL_RESPONSE');
        const result = JSON.parse(text);
        if (!result || typeof result !== 'object' || Array.isArray(result) || typeof result.ok !== 'boolean' ||
            result.ok === true && (!Object.prototype.hasOwnProperty.call(result, 'result') || result.result === null || typeof result.result !== 'object')) throw new Error('LOCAL_RESPONSE');
        if (closed) return;
        if (!frameReady() || ownerValue(getOwner) !== owner) { reply(source, origin, id, false, 'SESSION_CHANGED'); return; }
        if (result.ok === true && response.ok !== true) throw new Error('LOCAL_RESPONSE');
        if (result.ok === true) reply(source, origin, id, true, result.result);
        else reply(source, origin, id, false, typeof result.errorCode === 'string' && Object.prototype.hasOwnProperty.call(SAFE_ERRORS, result.errorCode) ? result.errorCode : 'LOCAL_REJECTED');
      } catch (_) {
        reply(source, origin, id, false, controller.signal.aborted ? 'LOCAL_TIMEOUT' : 'LOCAL_UNAVAILABLE');
      } finally {
        root.clearTimeout(timer);
        active.delete(id);
      }
    }
    root.addEventListener('message', receive);
    return { close: function () {
      if (closed) return;
      closed = true;
      root.removeEventListener('message', receive);
      for (const task of active.values()) { root.clearTimeout(task.timer); task.controller.abort(); }
      active.clear(); ids.clear();
    } };
  }
  root.installFtpCleanupBridge = installFtpCleanupBridge;
  if (typeof module !== 'undefined' && module.exports) module.exports = { installFtpCleanupBridge: installFtpCleanupBridge, googleOrigin: googleOrigin };
})(typeof window !== 'undefined' ? window : globalThis);
