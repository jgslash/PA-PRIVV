import { unameConf, emailConf, pwordConf } from '@/config/account-config.js';
import handleSubmit from './sign-in.js';

const SignIn = ({ setIsSigned }) => {
  const handleChange = (event) => { };

  return (
    <>
      <h3>Sign-in:</h3>
      <form onSubmit={(event) => handleSubmit(event, setIsSigned)}>
        <div className="input-field">
          <div className="label-field">
            <label htmlFor="username">Username:</label>
          </div>
          <input
            type="text"
            id="username"
            name="username"
            maxLength={unameConf.maxLength}
            onChange={handleChange}
            placeholder="Jane Doe"
          />
        </div>
        <div className="input-field">
          <div className="label-field">
            <label htmlFor="password">Password:</label>
          </div>
          <input
            type="password"
            id="password"
            name="password"
            maxLength={pwordConf.maxLength}
            onChange={handleChange}
            placeholder="1234Abc@"
          />
        </div>

        <p id="form-error" className="form-error"></p>
        <input type="submit" value="Sign in" />
      </form>
    </>
  );
}

export default SignIn;