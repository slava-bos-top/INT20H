import { Link } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { Platform } from 'react-native';

export function ExternalLink({ href, ...props }: React.ComponentProps<typeof Link> & { href: string }) {
  return (
    <Link
      target="_blank"
      {...props}
      href={href as any} // Використовуємо 'as any', щоб обійти сувору перевірку маршрутів expo-router
      onPress={(e) => {
        if (Platform.OS !== 'web') {
          // Запобігаємо переходу за замовчуванням у нативному середовищі
          e.preventDefault();
          // Відкриваємо посилання у вбудованому браузері
          WebBrowser.openBrowserAsync(href);
        }
      }}
    />
  );
}
