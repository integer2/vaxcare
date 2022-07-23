import { useState } from "react";

const formHooks = {
  // create hooks here
  useFormLogin: () => {
    const [formLogin, setFormLogin] = useState({
      username: "",
      password: ""
    });

    const handleChange = e => {
      setFormLogin({
        ...formLogin,
        [e.target.name]: e.target.value
      });
    }

    const handleSubmit = e => {
      e.preventDefault();
      console.log(formLogin);
    }

    return {
      formLogin,
      handleChange,
      handleSubmit
    }
  }
}

export default formHooks;