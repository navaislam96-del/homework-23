

const Button = ({btnText,className}) => {
  return (
    <button className={`bg-[#22C55E] py-4 px-5 rounded-xl text-white uppercase ${className}`}>{btnText}</button>
  )
}

export default Button;