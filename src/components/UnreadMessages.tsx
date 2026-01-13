import React, {useState, useEffect} from 'react';
import {useTranslation} from 'react-i18next';

const UnreadMessages: React.FC = () => {
    const {t} = useTranslation();
    const [count, setCount] = useState<number>(0);
    const [date] = useState<Date>(new Date());

    useEffect(() => {
        const randomCount = Math.floor(Math.random() * 10) + 1;
        setCount(randomCount);
    }, []);

    return (
        <div>
            <p>
                {t('unreadMessages', {count})} {t('lastMessageDate', {date})}
            </p>
        </div>
    );
};

export default UnreadMessages;
