import { useStrike } from "../context/StrikeContext";

export default function LoginModal() {
  const {
    showLogin,
    setShowLogin,
    loginView,
    setLoginView,
    registerName,
    setRegisterName,
    registerEmail,
    setRegisterEmail,
    registerPhone,
    setRegisterPhone,
    registerPassword,
    setRegisterPassword,
    confirmPassword,
    setConfirmPassword,
    registerLoading,
    registerError,
    setRegisterError,
    loginType,
    setLoginType,
    loginMethod,
    setLoginMethod,
    loginEmail,
    setLoginEmail,
    loginPassword,
    setLoginPassword,
    otp,
    setOtp,
    otpSent,
    setOtpSent,
    loginLoading,
    loginError,
    setLoginError,
    loginMessage,
    setLoginMessage,
    handlePasswordLogin,
    handleSendOtp,
    handleVerifyOtp,
    handleRegister,
  } = useStrike();

  return (
    <>
      {/* LOGIN AND REGISTRATION MODAL */}
      {showLogin && (
        <div
          className="modal-backdrop"
          onClick={() => setShowLogin(false)}
        >
          <div
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowLogin(false)}
              aria-label="Close"
            >
              ×
            </button>

            {/* CREATE ACCOUNT SCREEN */}
            {loginView === "register" ? (
              <>
                <span className="section-label">JOIN STRIKE</span>
                <h2 id="login-title">Create Account</h2>
                <p>
                  Create your account to discover and book events.
                </p>

                <form
                  className="booking-form"
                  onSubmit={handleRegister}
                >
                  <label className="form-field">
                    Full Name
                    <input
                      type="text"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Email Address
                    <input
                      type="email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Mobile Number
                    <input
                      type="tel"
                      value={registerPhone}
                      onChange={(e) => setRegisterPhone(e.target.value)}
                      placeholder="Enter your mobile number"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Password
                    <input
                      type="password"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      minLength="8"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Confirm Password
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      minLength="8"
                      required
                    />
                  </label>

                  {registerError && (
                    <p className="booking-error" role="alert">
                      {registerError}
                    </p>
                  )}

                  <button
                    className="primary-button modal-done"
                    type="submit"
                    disabled={registerLoading}
                  >
                    {registerLoading
                      ? "Creating Account..."
                      : "Create Account"}
                  </button>
                </form>

                <p style={{ textAlign: "center", marginTop: "18px" }}>
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setLoginView("login");
                      setRegisterError("");
                    }}
                  >
                    Login
                  </button>
                </p>
              </>
            ) : (
              <>
                <span className="section-label">WELCOME BACK</span>

                <h2 id="login-title">Login to STRIKE</h2>

                <p>Choose your preferred login method.</p>

                {/* LOGIN TYPE SELECTOR */}
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    margin: "20px 0",
                  }}
                >
                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginType === "USER" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginType("USER");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    User Login
                  </button>

                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginType === "ADMIN" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginType("ADMIN");
                      setLoginMethod("password");
                      setOtpSent(false);
                      setOtp("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Admin Login
                  </button>
                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginType === "ORGANISER" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginType("ORGANISER");
                      setLoginMethod("password");
                      setOtpSent(false);
                      setOtp("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Organizer Login
                  </button>
                </div>

                <p style={{ marginBottom: "16px" }}>
                  {loginType === "ADMIN"
                    ? "Sign in with your authorized administrator account."
                    : loginType === "ORGANISER"
                      ? "Sign in with the organizer account created by the administrator."
                      : "Sign in or create an account to book events."}
                </p>

                {/* LOGIN METHOD SELECTOR */}
                {loginType !== "ORGANISER" && <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    margin: "20px 0",
                  }}
                >
                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginMethod === "password" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginMethod("password");
                      setOtpSent(false);
                      setOtp("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Password
                  </button>
                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginMethod === "otp" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginMethod("otp");
                      setOtpSent(false);
                      setOtp("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Email OTP
                  </button>
                </div>}

                {loginType === "ORGANISER" || loginMethod === "password" ? (
                  <form
                    className="booking-form"
                    onSubmit={handlePasswordLogin}
                  >
                    <label className="form-field">
                      Email Address
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        required
                      />
                    </label>

                    <label className="form-field">
                      Password
                      <input
                        type="password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                      />
                    </label>

                    {loginError && (
                      <p className="booking-error" role="alert">
                        {loginError}
                      </p>
                    )}

                    <button
                      className="primary-button modal-done"
                      type="submit"
                      disabled={loginLoading}
                    >
                      {loginLoading
                        ? "Logging in..."
                        : loginType === "ADMIN"
                          ? "Login as Admin"
                          : loginType === "ORGANISER"
                            ? "Login as Organizer"
                            : "Login as User"}
                    </button>
                  </form>
                ) : (
                  <form
                    className="booking-form"
                    onSubmit={handleVerifyOtp}
                  >
                    <label className="form-field">
                      Email Address
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        required
                        disabled={otpSent || loginLoading}
                      />
                    </label>

                    {!otpSent ? (
                      <button
                        className="primary-button modal-done"
                        type="button"
                        onClick={handleSendOtp}
                        disabled={loginLoading || !loginEmail.trim()}
                      >
                        {loginLoading ? "Sending OTP..." : "Send Email OTP"}
                      </button>
                    ) : (
                      <>
                        <label className="form-field">
                          Enter 6-digit OTP
                          <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            value={otp}
                            onChange={(e) =>
                              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                            }
                            placeholder="Enter OTP sent to your email"
                            maxLength={6}
                            required
                          />
                        </label>

                        <button
                          className="primary-button modal-done"
                          type="submit"
                          disabled={loginLoading || otp.length !== 6}
                        >
                          {loginLoading
                            ? "Verifying..."
                            : loginType === "ADMIN"
                              ? "Verify & Login as Admin"
                              : "Verify & Login as User"}
                        </button>

                        <button
                          type="button"
                          className="text-button"
                          onClick={() => {
                            setOtpSent(false);
                            setOtp("");
                            setLoginError("");
                            setLoginMessage("");
                          }}
                          disabled={loginLoading}
                        >
                          Change email / send another OTP
                        </button>
                      </>
                    )}
                  </form>
                )}

                {loginMessage && (
                  <p
                    style={{
                      color: "#36c98f",
                      marginTop: "12px",
                    }}
                  >
                    {loginMessage}
                  </p>
                )}

                {loginError && (
                  <p className="booking-error" role="alert">
                    {loginError}
                  </p>
                )}

                {/* CREATE ACCOUNT LINK - USER LOGIN ONLY */}
                {loginType === "USER" && (
                <p style={{ textAlign: "center", marginTop: "18px" }}>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setLoginView("register");
                      setRegisterError("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Create Account
                  </button>
                </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
