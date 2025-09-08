import React from 'react'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { Popconfirm } from 'antd';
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
function NoteItem({setText, notes, setNotes, setEdit,  }: Props) {
    return (
        <div>
            {notes.map((note) => {
                return (
                    <li key={note.id} className='rounded-[4px] bg-[#333333] h-[50px] mb-[10px] border-t-4 border-t-[#FFC53D] p-[10px] flex items-center justify-between'>
                        <p className='text-[#FFFFFF] text-[16px] font-[400]'>{note.text}</p>
                        <div className='flex items-center gap-[10px]'>
                            <EditOutlinedIcon fontSize="small" className='text-[#FFFFFF] cursor-pointer ' onClick={() => { setEdit(note.id); setText(note.text); }} />
                            <Popconfirm
                                title="Delete the task"
                                description="Are you sure to delete this task?"
                                okText="Yes"
                                cancelText="No"
                                onConfirm={() => setNotes((prev) => prev.filter((n) => n.id !== note.id))}
                            >
                                <DeleteOutlineOutlinedIcon fontSize="small" className="text-white cursor-pointer" />
                            </Popconfirm>
                        </div>
                    </li>
                )
            })}
        </div>
    )
}

export default NoteItem
