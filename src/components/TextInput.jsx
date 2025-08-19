import { createSignal } from "solid-js";

const TextInput = (props) => {
  // Props:
  // value: string
  // onChange: (value: string) => void
  // placeholder?: string
  // class?: string
  // disabled?: boolean
  // required?: boolean
  // name?: string
  // id?: string
  // type?: string (default: "text")

  const [focused, setFocused] = createSignal(false);

  return (
    <input
      type={props.type || "text"}
      value={props.value}
      onInput={(e) => props.onChange(e.currentTarget.value)}
      placeholder={props.placeholder || ""}
      name={props.name}
      id={props.id}
      required={props.required}
      disabled={props.disabled}
      class={`block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all duration-150
        ${
          props.disabled
            ? "bg-gray-100 cursor-not-allowed"
            : "hover:border-gray-400"
        }
        ${focused() ? "ring-1 ring-blue-500 border-blue-500" : ""}
        ${props.class || ""}`}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      autocomplete={props.autocomplete || "off"}
    />
  );
};

export default TextInput;
