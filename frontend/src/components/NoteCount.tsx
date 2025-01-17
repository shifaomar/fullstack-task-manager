import React, { useState, useEffect} from 'react';
import { getNoteCount } from '../services/noteService';

const NoteCount: React.FC = () => {
    const [count, setCount] = useState<number | null>(null);

    useEffect(() => {
        const fetchNotesCount = async () => {         
        setCount(await getNoteCount());

        };
        fetchNotesCount();
      }, []);
    return(
        <div>
            {count !== null ? (
                <p>Note Count = {count}</p>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
};

export default NoteCount;