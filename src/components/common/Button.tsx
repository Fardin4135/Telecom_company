type ButtonProps = {
  label: string;
};

const Button = ({ label }: ButtonProps) => {
  return (
    <button className="bg-primary text-white px-4 py-2 rounded-lg">
      {label}
    </button>
  );
};

export default Button;
