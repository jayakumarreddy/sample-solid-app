import { createSignal, For, Show, onCleanup, onMount } from "solid-js";

const Select = (props) => {
  // Props:
  // data: Array<Object> | Array<string>
  // compareKey?: string - key to use for comparison in object array
  // displayKey?: string - key to display in select options for object array
  // customOptionRenderer?: (item: any) => JSX.Element - custom JSX renderer for options
  //   Example: customOptionRenderer={(item) => (
  //     <div class="flex items-center gap-2">
  //       <span class="w-3 h-3 rounded-full bg-green-500"></span>
  //       <span>{item.name}</span>
  //       <span class="text-xs text-gray-500">({item.count})</span>
  //     </div>
  //   )}
  // placeholder?: string - placeholder text
  // value: string - selected value
  // onChange: (value: string) => void - change handler
  // class?: string - additional classes for select element
  // disabled?: boolean - disable the select
  // required?: boolean - make the select required
  // name?: string - name attribute for the select
  // id?: string - id attribute for the select

  const [isOpen, setIsOpen] = createSignal(false);
  let dropdownRef;

  // Close dropdown when clicking outside
  onMount(() => {
    const handleClick = (e) => {
      if (isOpen() && dropdownRef && !dropdownRef.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    onCleanup(() => document.removeEventListener("mousedown", handleClick));
  });

  // Get display value based on current selection
  const getDisplayValue = () => {
    if (!props.value) return props.placeholder || "Select an option";

    if (Array.isArray(props.data)) {
      if (
        typeof props.data[0] === "object" &&
        props.displayKey &&
        props.compareKey
      ) {
        const selectedItem = props.data.find(
          (item) => item[props.compareKey] === props.value
        );
        if (selectedItem) {
          // If customOptionRenderer is provided, use it for rendering
          if (props.customOptionRenderer) {
            return props.customOptionRenderer(selectedItem);
          }
          return selectedItem[props.displayKey];
        }
        return props.placeholder || "Select an option";
      } else {
        return props.value;
      }
    }
    return props.placeholder || "Select an option";
  };

  return (
    <div class="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen())}
        class={`relative w-full cursor-pointer rounded-lg bg-white py-2 pl-3 pr-10 text-left border 
          focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500
          ${
            props.disabled
              ? "bg-gray-100 cursor-not-allowed"
              : "hover:border-gray-400"
          }
          ${props.class || ""}`}
        disabled={props.disabled}
      >
        <div class="block truncate text-sm">{getDisplayValue()}</div>
        <span class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
          <svg
            class={`h-5 w-5 text-gray-400 transition-transform duration-200 
              ${isOpen() ? "transform rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>

      <Show when={isOpen() && !props.disabled}>
        <div class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
          <Show
            when={props.data.length > 0}
            fallback={
              <div class="relative cursor-default select-none py-2 px-4 text-gray-700">
                No options available
              </div>
            }
          >
            <For each={props.data}>
              {(item) => {
                const value =
                  typeof item === "object" ? item[props.compareKey] : item;
                const display =
                  typeof item === "object" ? item[props.displayKey] : item;

                return (
                  <div
                    class={`cursor-pointer select-none py-2 pl-3 pr-9 text-sm
                      ${
                        value === props.value
                          ? "bg-blue-100 text-blue-900"
                          : "text-gray-900 hover:bg-gray-100"
                      }`}
                    onClick={() => {
                      props.onChange(value);
                      setIsOpen(false);
                    }}
                  >
                    {props.customOptionRenderer
                      ? props.customOptionRenderer(item)
                      : display}
                  </div>
                );
              }}
            </For>
          </Show>
        </div>
      </Show>

      {/* Hidden select for form submission if needed */}
      <select
        name={props.name}
        id={props.id}
        required={props.required}
        value={props.value}
        class="sr-only"
        onChange={(e) => props.onChange(e.target.value)}
      >
        <option value="">{props.placeholder || "Select an option"}</option>
        <For each={props.data}>
          {(item) => {
            const value =
              typeof item === "object" ? item[props.compareKey] : item;
            const display =
              typeof item === "object" ? item[props.displayKey] : item;
            return <option value={value}>{display}</option>;
          }}
        </For>
      </select>
    </div>
  );
};

export default Select;
