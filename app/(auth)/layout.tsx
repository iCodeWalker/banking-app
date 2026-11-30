import Image from "next/image";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="flex min-h-screen w-full justify-between font-inter">
      {children}
      <div className="auth-asset overflow-hidden">
        <div className="flex w-full items-center justify-end gap-5 pl-4 xl:gap-6 xl:pl-8">
          <div className="flex flex-col items-end gap-5">
            <Image
              src="/icons/auth-banks.svg"
              alt="Bank accounts preview"
              width={360}
              height={288}
              className="w-[260px] rounded-2xl shadow-lg xl:w-[320px] 2xl:w-[360px]"
            />
            <Image
              src="/icons/auth-categories.svg"
              alt="Top categories preview"
              width={295}
              height={378}
              className="w-[220px] rounded-2xl shadow-lg xl:w-[265px] 2xl:w-[295px]"
            />
          </div>
          <Image
            src="/icons/auth-image.svg"
            alt="Auth image"
            width={630}
            height={580}
            className="w-[440px] shrink-0 rounded-l-2xl shadow-lg xl:w-[540px] 2xl:w-[630px]"
            priority
          />
        </div>
      </div>
    </main>
  );
}
