export function friendlyMessage(message) {
  if (typeof message !== "string") return message;
  if (message.includes("Incompatible units for operation")) {
    return "These units don't work together. For addition or subtraction, choose two lengths (m and km) or two masses (g and kg).";
  }
  return message;
}

export const calculationMessage = (error) =>
  friendlyMessage(error.response?.data?.message || error.message);
export const calculationLabel = ({ value, unit }) => [value, unit].filter(Boolean).join(" ");
export const dimensionLabel = (unit) => unit.dimension.startsWith("CUSTOM:")
  ? unit.dimension.slice("CUSTOM:".length) : unit.dimension.toLowerCase();
