import { reconnectSocket } from '@/socket/socket.js';

function getFormValue(type) {
  return document.getElementById(type).value;
}

function setFormError(type, msg) {
  document.getElementById(type + "-error").innerText = msg;
}

export default async function handleSubmit(event, setIsSigned) {
  event.preventDefault();
  fetch("/api/user/signin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: getFormValue("username"),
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
    });
};