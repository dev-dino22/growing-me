import { type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

function Layout({ children }: Props) {
  return (
    <div
      css={(theme) => ({
        width: "100%",
        height: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",

        backgroundColor: theme.PALETTE.gray[0],
      })}
    >
      <div
        css={(theme) => ({
          width: "100%",
          maxWidth: theme.LAYOUT.maxWidth,
          minHeight: "100vh",
          backgroundColor: theme.PALETTE.gray[5],
        })}
      >
        {children}
      </div>
    </div>
  );
}

export default Layout;
