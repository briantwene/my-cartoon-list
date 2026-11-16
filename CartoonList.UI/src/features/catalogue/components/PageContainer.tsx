import React, { type ReactNode } from "react";

type PageContainerProps = {
  children: ReactNode;
};

function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col py-8 gap-8 flex-1">
      {children}
    </div>
  );
}

export default PageContainer;
