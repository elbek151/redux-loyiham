import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../../redux/userSlice";

const CreateUser = () => {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [surName, setSurName] = useState("");
  // const [data, setData] = useState([]);

  const handeSumbit = (e) => {
    e.preventDefault();
    const user = {
      name: name,
      surName: surName,
    };
    dispatch(addUser(user));
  };

  // console.log(data);

  return (
    <div>
      <form onSubmit={handeSumbit}>
        <input
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Ismi"
          value={name}
        />
        <input
          onChange={(e) => setSurName(e.target.value)}
          type="text"
          placeholder="Familiya"
          value={surName}
        />
        <input type="text" placeholder='Raqamingizni kiriting' />
        <button>Send</button>
      </form>
    </div>
  );
};

export default CreateUser;
