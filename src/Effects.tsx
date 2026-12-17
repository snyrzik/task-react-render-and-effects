import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const [message, setMessage] = useState(-1);
    const sourceId = props.sourceId;

    useEffect(() => {
        setMessage(-1);

        function onMessage(value: number) {
            setMessage(value);
        }

        subscribe(sourceId, onMessage);
        return () => {
            unsubscribe(sourceId, onMessage);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {message}
        </div>
    );
}
