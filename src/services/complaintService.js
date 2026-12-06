import { invokeRaqeebApi } from './supabase';

export function fetchHomeBootstrap() {
  return invokeRaqeebApi('bootstrap');
}

export function fetchComplaints(statusFilter = 'All') {
  return invokeRaqeebApi('list_complaints', { statusFilter });
}

export function fetchComplaintDetails(id) {
  return invokeRaqeebApi('get_complaint', { id });
}

export function createComplaint(payload) {
  return invokeRaqeebApi('create_complaint', payload);
}

export function fetchNotifications() {
  return invokeRaqeebApi('list_notifications');
}

export function markNotificationRead(id) {
  return invokeRaqeebApi('mark_notification_read', { id });
}

export function markAllNotificationsRead() {
  return invokeRaqeebApi('mark_all_notifications_read');
}

export function fetchProfile() {
  return invokeRaqeebApi('get_profile');
}

export function updatePreferredLanguage(preferred_language) {
  return invokeRaqeebApi('update_language', { preferred_language });
}
