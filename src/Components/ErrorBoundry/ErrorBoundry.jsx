import React from "react";

class ErrorBoundry extends React.Component {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Error:", error);
    console.error("Info:", info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="d-flex flex-column align-items-center justify-content-center vh-100">
            <h1>Error 404🫤</h1>
          <h1 className="text-danger mb-4">
            Noob Developer <b>Mane! </b> Kya cheda?
          </h1>
            <img
                src="https://imgs.search.brave.com/x5bt0WJ7YQ361dYOHWCy0KPXIrnUXr0f6qku02d7Yug/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9naWZk/Yi5jb20vaW1hZ2Vz/L2hpZ2gvcGFuaWNr/aW5nLW1hbi1zdXJw/cmlzZS1zdXJwcmlz/ZS1tZW1lLTgxYXdt/MmV3bGl2YTE5c20u/Z2lm.gif"
                alt="Error Occurred"
                style={{ width: "300px", height: "300px" }}
            /> 
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundry;
