import { reconnectSocket } from '@/socket/socket.js';
import { unameConf, emailConf, pwordConf } from '@/config/account-config.js';

const formInputs = ["username", "email", "password", "cpassword", "terms"];

//True: ERROR, False: NO ERROR
const formErrors = {
  username: false,
  email: false,
  password: false,
  cpassword: false,
  terms: false,
};

function getFormValue(type) {
  return document.getElementById(type).value;
}

function setFormError(type, msg) {
  document.getElementById(type + "-error").innerText = msg;
}

export function checkFormError(type) {
  let value;
  if (type != "terms") {
    value = document.getElementById(type).value;
  }

  if (type === "username") {
    if (value) {
      let uname = value;

      let unameLengthRe = new RegExp(
        `^.{${unameConf.minLength},${unameConf.maxLength}}$`,
      );
      let unameCharRe = /^[a-zA-Z0-9_-]+$/;

      if (!unameLengthRe.test(uname)) {
        setFormError(
          "username",
          "The username must be around 3-16 characters.",
        );
        formErrors["username"] = true;
      } else if (!unameCharRe.test(uname)) {
        setFormError(
          "username",
          "The username must contain only these characters: a-z,A-Z,0-9,-,_.",
        );
        formErrors["username"] = true;
      } else {
        setFormError("username", null);
        formErrors["username"] = false;
      }
    } else {
      setFormError("username", "The username can't be blank.");
      formErrors["username"] = true;
    }
  } else if (type === "email") {
    if (value) {
      let email = value;

      let emailRe = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$/;
      let emailParts = email.split("@");

      if (!emailRe.test(email)) {
        setFormError("email", "Invalid email address.");
        formErrors["email"] = true;
      } else if (!(emailParts[0].length <= emailConf.maxLength)) {
        setFormError("email", "The email address is too long.");
        formErrors["email"] = true;
      } else if (!emailConf.whitelist.includes(emailParts[1])) {
        setFormError("email", "The email address' provider isn't whitelisted.");
        formErrors["email"] = true;
      } else {
        setFormError("email", null);
        formErrors["email"] = false;
      }
    } else {
      setFormError("email", "The email can't be blank.");
      formErrors["email"] = true;
    }
  } else if (type === "password") {
    if (value) {
      if (formErrors["cpassword"] && getFormValue("cpassword") === value) {
        checkFormError("cpassword");
      }

      let pword = value;

      let pwordRe = new RegExp(
        `^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{${pwordConf.minLength},${pwordConf.maxLength}}$`,
      );

      if (!pwordRe.test(pword)) {
        setFormError(
          "password",
          "The password must be 8-20 characters, and must only contain at least one of these characters: a-z,A-Z,0-9,#,@,$,?.",
        );
        formErrors["password"] = true;
      } else {
        setFormError("password", null);
        formErrors["password"] = false;
      }
    } else {
      setFormError("password", "The password can't be blank.");
      formErrors["password"] = true;
    }
  } else if (type === "cpassword") {
    if (getFormValue("password") !== value) {
      setFormError("cpassword", "The passwords don't match.");
      formErrors["cpassword"] = true;
    } else {
      setFormError("cpassword", null);
      formErrors["cpassword"] = false;
    }
  } else if (type === "terms") {
    if (!document.getElementById("terms").checked) {
      setFormError("terms", "The terms must be accepted.");
      formErrors["terms"] = true;
    } else if (formErrors["terms"]) {
      setFormError("terms", null);
      formErrors["terms"] = false;
    }
  }
}

function checkAllFormErrors() {
  let input;

  for (let i = 0; i < formInputs.length; i++) {
    input = formInputs[i];

    checkFormError(input);
  }
}

async function signUp(setIsSigned) {
  fetch("/api/user/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: getFormValue("username"),
      email: getFormValue("email"),
      password: getFormValue("password"),
      captcha: "",
    }),
  })
    .then(async res => {
      if (res.ok) {
        setIsSigned(true);
        reconnectSocket();
        return;
      }
      setFormError("form", "Something went wrong.");
      if (process.env.NODE_ENV === "development") {
        const resError = await res.text();
        throw new Error(resError);
      }
    })
    .catch(err => {
      setFormError("form", "Something went wrong.");
      console.error(err);
    })

}

export const handleSubmit = async (event, setIsSigned) => {
  event.preventDefault();

  checkAllFormErrors();

  if (formErrors["username"] || formErrors["email"] || formErrors["password"] || formErrors["cpassword"] || formErrors["terms"]) {
    setFormError("form", "Check the inputs' errors.");
    return;
  } else {
    setFormError("form", null);
  }

  signUp(setIsSigned);
};