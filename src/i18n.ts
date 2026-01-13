import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';

i18n.use(initReactI18next).init({
    resources: {
        ru: {
            translation: {
                unreadMessages_one: 'У вас {{count}} непрочитанное сообщение',
                unreadMessages_few: 'У вас {{count}} непрочитанных сообщения',
                unreadMessages_many: 'У вас {{count}} непрочитанных сообщений',
                lastMessageDate: '({{date, datetime}})',
            },
        },
    },
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: {
        escapeValue: false,
        format: (value, format) => {
            if (format === 'datetime' && value instanceof Date) {
                const day = String(value.getDate()).padStart(2, '0');
                const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
                const month = months[value.getMonth()];
                const hours = String(value.getHours()).padStart(2, '0');
                const minutes = String(value.getMinutes()).padStart(2, '0');
                const seconds = String(value.getSeconds()).padStart(2, '0');
                return `${day} ${month} ${hours}:${minutes}:${seconds}`;
            }
            return value;
        },
    },
    pluralSeparator: '_',
});

export default i18n;
