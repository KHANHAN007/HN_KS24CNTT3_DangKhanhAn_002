import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import React from 'react';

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
function InputAndSave({ text, setText,  setNotes, edit, setEdit, error, setError, inpRef }: Props) {
  const addOrEditNode = () => {
    console.log("click");
    const trimmed = text.trim();
    if (!trimmed) {
      setError(true);
      return;
    };
    if (edit) {
      setNotes((prev) => {
        return prev.map((t) => (t.id === edit ? { ...t, text: trimmed } : t));
      })
      setEdit('');
    }
    else {
      setNotes((prev) => [...prev, { id: crypto.randomUUID(), text: trimmed }])
    }
    setText("");
  }
  return (
    <div className='bg-[#FFC53D] w-[350px]  rounded-tl-[8px] rounded-tr-[8px] px-[13px] py-[15px]'>
      <div className='flex justify-between items-center mb-[10px]'>
        <h3 className='font-[600] text-[18px]'>STICKY NOTE</h3>
        <SaveOutlinedIcon className='cursor-pointer' onClick={addOrEditNode} />
      </div>
      <input type="text" className='h-[80px] w-[100%] border-none outline-none px-[10px] bg-[#333333] rounded-[4px] text-[#FFFFFF]'
        value={text}
        onChange={(e) => { setText(e.target.value); setError(false); }}
        ref={inpRef}
        autoFocus={!edit}
      />
      {error && <p className='text-red-500 mt-[5px] font-[600] text-center'>Nội dung ghi chú không được bỏ trống</p>}
    </div>
  )
}

export default InputAndSave
