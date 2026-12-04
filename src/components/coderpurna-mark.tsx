export const MARK_PATH =
  "M192 256H64v-64h128v64ZM64 192H0V64h64v128ZM192 64H64V0h128v64ZM256 0h192v64h64v64h-64v64H320v64h-64zm64 64v64h128V64z";

export function CoderPurnaMark(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 256" {...props}>
      <path fill="currentColor" fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}
