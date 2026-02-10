import "./Button.css";

function Button({ personType }) {
  function getBtnColor() {
    if (personType === "friend") {
      return "color-friend";
    } else if (personType === "teacher") {
      return "color-teacher";
    } else if (personType === "student") {
      return "color-student";
    } else {
      return null;
    }
  }

  return (
    <>
      <button className={getBtnColor()}>Click</button>
    </>
  );
}

export default Button;
