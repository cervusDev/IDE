"use client";

import { ChangeEvent, InputHTMLAttributes, KeyboardEvent, useState } from "react";
import { useFormContext } from "react-hook-form";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label: string;
  allowDecimal?: boolean;
  allowNegative?: boolean;
}

export function Input({
  name,
  label,
  type = "text",
  allowDecimal = false,
  allowNegative = false,
  onChange,
  onKeyDown,
  ...props
}: InputProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const [showPassword, setShowPassword] = useState(false);

  const error = errors[name]?.message as string | undefined;
  const isPassword = type === "password";
  const isNumber = type === "number";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const registered = register(name);

  const sanitizeNumericValue = (rawValue: string): string => {
    let result = rawValue;

    // Padroniza vírgula para ponto se decimais forem permitidos
    if (allowDecimal) {
      result = result.replace(/,/g, ".");
    }

    // Remove qualquer caractere fora do permitido
    const allowedPattern = allowDecimal
      ? allowNegative
        ? /[^0-9.-]/g
        : /[^0-9.]/g
      : allowNegative
        ? /[^0-9-]/g
        : /[^0-9]/g;

    result = result.replace(allowedPattern, "");

    // Mantém apenas um sinal de '-' no início, se permitido
    if (allowNegative) {
      const hasLeadingMinus = result.startsWith("-");
      result = result.replace(/-/g, "");
      if (hasLeadingMinus) {
        result = "-" + result;
      }
    }

    // Mantém apenas o primeiro ponto decimal, se permitido
    if (allowDecimal) {
      const parts = result.split(".");
      if (parts.length > 2) {
        result = parts[0] + "." + parts.slice(1).join("");
      }
    }

    return result;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (isNumber) {
      const blockedKeys = ["e", "E", "+"];
      if (!allowNegative) blockedKeys.push("-");
      if (!allowDecimal) blockedKeys.push(".", ",");

      if (blockedKeys.includes(e.key)) {
        e.preventDefault();
      }
    }

    onKeyDown?.(e);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (isNumber) {
      e.target.value = sanitizeNumericValue(e.target.value);
    }

    registered.onChange(e);
    onChange?.(e);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={name}
        className="text-sm font-medium text-zinc-700"
      >
        {label}
      </label>

      <div className="relative flex items-center">
        <input
          id={name}
          type={inputType}
          inputMode={isNumber ? (allowDecimal ? "decimal" : "numeric") : props.inputMode}
          {...registered}
          {...props}
          onKeyDown={handleKeyDown}
          onChange={handleChange}
          className={`h-11 focus:border-[#307FE2] w-full rounded-xl border bg-white px-3.5 text-sm text-zinc-900 placeholder:text-zinc-500 placeholder:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#D72685] focus:border-[#D72685] transition-all shadow-sm ${
            isPassword ? "pr-11" : ""
          } ${
            error
              ? "border-red-500 focus:ring-red-500 focus:border-red-500"
              : "border-zinc-300"
          }`}
        />

        {/* Botão de Exibir/Ocultar Senha integrado nativamente */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 text-zinc-400 hover:text-zinc-700 transition-colors cursor-pointer"
            aria-label={showPassword ? "Ocultar senha" : "Exibir senha"}
          >
            {showPassword ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1.05" y1="1.05" x2="22.95" y2="22.95"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </button>
        )}
      </div>

      {error && (
        <span className="text-xs text-red-600 font-medium">
          {error}
        </span>
      )}
    </div>
  );
}