interface Props {

  label: string;

  value: string | number;

  onChange: (
    value: string
  ) => void;

}

export function InputField({

  label,
  value,
  onChange

}: Props) {

  return (

    <div
      className="
        space-y-2
      "
    >

      <label
        className="
          text-sm
          font-medium
        "
      >

        {label}

      </label>

      <input

        value={value}

        onChange={(e) =>
          onChange(
            e.target.value
          )
        }

        className="
          w-full
          rounded-xl
          border
          bg-background/50
          px-4
          py-3
          outline-none
          transition
          focus:ring-2
          focus:ring-primary
        "
      />

    </div>

  );

}