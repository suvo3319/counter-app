export const Button = ({ text, handleClick }) => {
  return (
    <button className="my-button" onClick={handleClick}>
      {text}
    </button>
  );
};
