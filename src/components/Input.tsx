type InputProps = {
  id: string;
  labelText?: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input = ({ id, labelText, className, ...props }: InputProps) => {
  return (
    <div className={className}>
      {labelText && <label htmlFor={id}>{labelText}</label>}
      <input id={id} {...props} />
    </div>
  );
};

export default Input;