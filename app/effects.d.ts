declare module "workspace-scroll" {
  export function start(): () => void;
}
declare module "workspace-gradient" {
  const Gradient: import("react").ComponentType;
  export default Gradient;
}
