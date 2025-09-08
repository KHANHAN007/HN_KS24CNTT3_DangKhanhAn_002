import React from 'react'
import NoteItem from './NoteItem';

type Props = {
    text: string,
    setText: React.Dispatch<React.SetStateAction<string>>;
    notes: any[];
    setNotes: React.Dispatch<React.SetStateAction<any[]>>;
    edit: string;
    setEdit: React.Dispatch<React.SetStateAction<string>>;
    error: boolean;
    setError: React.Dispatch<React.SetStateAction<boolean>>;
    inpRef: React.RefObject<any>
}
function ListNode({ text, setText, notes, setNotes, edit, setEdit, error, setError, inpRef }: Props) {
    return (
        <div className='h-[calc(100%-146px)] bg-[#202020] rounded-b-[8px] overflow-hidden overflow-y-auto p-[13px]'>
            <ul >
                <NoteItem
                    text={text}
                    setText={setText}
                    notes={notes}
                    setNotes={setNotes}
                    edit={edit}
                    setEdit={setEdit}
                    error={error}
                    setError={setError}
                    inpRef={inpRef}
                />
            </ul>
        </div>
    )
}

export default ListNode
