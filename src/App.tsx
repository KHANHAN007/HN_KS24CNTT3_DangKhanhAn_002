import React from "react";
import InputAndSave from "./components/InputAndSave"
import ListNode from "./components/ListNode";

interface Node {
    id: string;
    text: string;
}

function App() {
  const [text, setText] = React.useState("");
  const [error, setError] = React.useState(false);
  const [edit, setEdit] = React.useState('');
  const [notes, setNotes] = React.useState<Node[]>(() => {
    const save = localStorage.getItem("notes");
    return save ? JSON.parse(save) : [
      { id: crypto.randomUUID(), text: 'Len ke hoach' }
    ]
  });
  React.useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const inpRef = React.useRef<any>(null);
  React.useEffect(() => {
    inpRef.current?.focus();
    inpRef.current?.select();
  }, [edit])
  return (
    <div className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[350px] h-[550px] bg-blue-500 rounded-[8px]'>
      <InputAndSave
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

      <ListNode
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
    </div>
  )
}

export default App
