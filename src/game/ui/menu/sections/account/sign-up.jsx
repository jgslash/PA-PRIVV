import { unameConf, emailConf, pwordConf } from '@/config/account-config.js';
import { checkFormError, handleSubmit } from './sign-up.js';

const SignUp = ({ setIsSigned }) => {
  const handleChange = (event) => {
    checkFormError(event.target.name);
  };

  return (
    <>
      <h3>Sign-up:</h3>
      <form onSubmit={(event) => handleSubmit(event, setIsSigned)}>
        <div className="input-field">
          <div className="label-field">
            <label htmlFor="username">Username:</label>
            <p id="username-error" className="form-error"></p>
          </div>
          <input type="text" id="username" name="username" maxLength={unameConf.maxLength} onChange={handleChange} placeholder="John Doe" />
        </div>

        <div className="input-field">
          <div className="label-field">
            <label htmlFor="email">Email:</label>
            <p id="email-error" className="form-error"></p>
          </div>
          <input type="email" id="email" name="email" maxLength={emailConf.maxLength + 12} onChange={handleChange} placeholder="johndoe@example.com" />
        </div>

        <div className="input-field">
          <div className="label-field">
            <label htmlFor="password">Password:</label>
            <p id="password-error" className="form-error"></p>
          </div>
          <input type="password" id="password" name="password" maxLength={pwordConf.maxLength} onChange={handleChange} placeholder="1234Abc@" />
        </div>

        <div className="input-field">
          <div className="label-field">
            <label htmlFor="cpassword">Confirm password:</label>
            <p id="cpassword-error" className="form-error"></p>
          </div>
          <input type="password" id="cpassword" name="cpassword" maxLength={pwordConf.maxLength} onChange={handleChange} placeholder="1234Abc@" />
        </div>

        <div className="input-field">
          <p id="terms-error" className="form-error"></p>
          <div id="accept-terms">
            <input type="checkbox" id="terms" name="terms" onChange={handleChange} />
            <p>
              Before continuing, you agree to accept our <a href="/tos" target="_blank">Terms of Service</a>.
            </p>
          </div>
        </div>

        <p id="form-error" className="form-error"></p>
        <input type="submit" value="Sign up" />
      </form>
    </>
  );
}

export default SignUp;