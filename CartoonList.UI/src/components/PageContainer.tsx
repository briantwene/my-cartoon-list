import { type ReactNode } from "react";

type PageContainerProps = {
  flexMode?: "row" | "col";
  children: ReactNode;
};

function PageContainer({ children, flexMode = "col" }: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-${flexMode} py-8 gap-8 flex-1`}
    >
      {children}
    </div>
  );
}

export default PageContainer;
