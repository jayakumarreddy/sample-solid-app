const Button = (props) => {
  // Props:
  // children: ReactNode
  // onClick: () => void
  // type?: string (default: "button")
  // class?: string
  // disabled?: boolean
  // name?: string
  // id?: string

  return (
    <button
      type={props.type || "button"}
      onClick={props.onClick}
      name={props.name}
      id={props.id}
      disabled={props.disabled}
      class={`inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 shadow-sm transition-all duration-150
        hover:bg-blue-50 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200 disabled:cursor-not-allowed
        cursor-pointer
        ${props.class || ""}`}
    >
      {props.children}
    </button>
  );
};

export default Button;
