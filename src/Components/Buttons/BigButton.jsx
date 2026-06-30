import React, { forwardRef } from "react";

const BigButton = forwardRef(
  (
    {
      children,
      variant = "filled",
      size = "sm",
      icon: Icon,
      className = "",
      onClick,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      "group relative overflow-hidden font-[Inter] font-medium flex justify-center items-center cursor-pointer transition-all duration-300 ease-out active:scale-[0.97]";

    const variants = {
      filled:
        "bg-[#0A0F1D] text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.03]",

      outlined:
        "border border-[#0A0F1D] text-[#0A0F1D] hover:bg-[#0A0F1D] hover:text-white hover:-translate-y-1 hover:scale-[1.03]",

      ghost: "text-[#0A0F1D] hover:-translate-y-1 hover:scale-[1.03]",
    };

    const sizes = {
      sm: {
        button: "text-[0.65vw] gap-[0.8vw] py-[0.8vw] px-[1.8vw]",
      },

      md: {
        button: "text-[0.75vw] gap-[1vw] py-[1vw] px-[2.5vw]",
      },

      lg: {
        button: "text-[0.9vw] gap-[1.2vw] py-[1.2vw] px-[3vw]",
      },

      xl: {
        button: "text-[1vw] gap-[1.4vw] py-[1.4vw] px-[3.5vw]",
      },
    };

    return (
      <button
        ref={ref}
        type={type}
        onClick={onClick}
        className={`
          ${baseStyles}
          ${variants[variant]}
          ${sizes[size].button}
          ${className}
        `}
        {...props}
      >
        <span>{children}</span>

        {Icon && (
          <span className="transition-transform duration-300 ease-out group-hover:translate-x-2">
            <Icon />
          </span>
        )}
      </button>
    );
  },
);

export default BigButton;
