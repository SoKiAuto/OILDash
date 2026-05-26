interface Props {

  online?: boolean;

}

export function DeviceStatusChip({

  online = true

}: Props) {

  return (

    <div
      className={`
        flex
        items-center
        gap-2
        border
        px-2
        py-1
        text-[8px]
        font-black
        tracking-[0.16em]

        ${
          online
            ? `
              border-success/30
              bg-success/10
              text-success
            `
            : `
              border-danger/30
              bg-danger/10
              text-danger
            `
        }
      `}
    >

      <div
        className={`
          h-1.5
          w-1.5

          ${
            online
              ? "bg-success"
              : "bg-danger"
          }
        `}
      />

      {
        online
          ? "ONLINE"
          : "OFFLINE"
      }

    </div>

  );

}