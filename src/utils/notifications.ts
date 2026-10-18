import type { Habit } from '../types/habit';
import { playHabitCompleteSound } from './audio';

export interface NotificationStatus {
  supported: boolean;
  permission: NotificationPermission | 'unsupported';
}

/**
 * Checks current notification permission and browser support
 */
export function getNotificationStatus(): NotificationStatus {
  if (!('Notification' in window)) {
    return { supported: false, permission: 'unsupported' };
  }
  return { supported: true, permission: Notification.permission };
}

/**
 * Requests notification permissions from the user
 */
export async function requestNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (!('Notification' in window)) {
    return 'unsupported';
  }
  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (err) {
    console.error('Error requesting notification permission:', err);
    return Notification.permission;
  }
}

/**
 * Dispatches a notification via ServiceWorker registration if available, or fallback to window.Notification
 */
export async function sendNotification(title: string, options?: NotificationOptions): Promise<boolean> {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return false;
  }

  const defaultOptions: NotificationOptions & { vibrate?: number[] } = {
    icon: '/icon.svg',
    badge: '/icon.svg',
    requireInteraction: false,
    ...options,
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && reg.showNotification) {
        await reg.showNotification(title, defaultOptions);
        playHabitCompleteSound();
        return true;
      }
    }

    new Notification(title, defaultOptions);
    playHabitCompleteSound();
    return true;
  } catch (e) {
    console.warn('Fallback standard notification due to:', e);
    try {
      new Notification(title, defaultOptions);
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Sends an immediate test notification to confirm setup
 */
export async function triggerTestNotification(): Promise<boolean> {
  const perm = await requestNotificationPermission();
  if (perm !== 'granted') {
    return false;
  }

  return sendNotification('⚡ Superhuman Mode Activated!', {
    body: 'Your phone notifications are now synced with your habit protocol. Zero excuses.',
    tag: 'test-ping',
  });
}

/**
 * Checks if any habit is scheduled for the current hour and minute, and notifies the user
 */
export function checkScheduledHabitAlerts(habits: Habit[], alreadyNotifiedKeys: Set<string>): void {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return;
  }

  const now = new Date();
  const currentHours = String(now.getHours()).padStart(2, '0');
  const currentMinutes = String(now.getMinutes()).padStart(2, '0');
  const currentTime = `${currentHours}:${currentMinutes}`;
  const todayKey = now.toISOString().slice(0, 10);

  habits.forEach((habit) => {
    if (habit.scheduledTime === currentTime) {
      const alertKey = `${todayKey}-${habit.id}-${currentTime}`;
      if (!alreadyNotifiedKeys.has(alertKey)) {
        alreadyNotifiedKeys.add(alertKey);

        sendNotification(`⚡ Time for: ${habit.name}`, {
          body: habit.microStep ? `Micro-step: ${habit.microStep}` : `Scheduled at ${habit.scheduledTime}. Break inertia now!`,
          tag: habit.id,
        });
      }
    }
  });
}
