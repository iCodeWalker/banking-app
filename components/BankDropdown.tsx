"use client";

import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
} from "@/components/ui/select";
import { cn, formUrlQuery, formatAmount } from "@/lib/utils";

export const BankDropdown = ({
  accounts = [],
  setValue,
  otherStyles,
}: BankDropdownProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selected, setSeclected] = useState(accounts[0]);
  const [isPending, startTransition] = useTransition();

  const handleBankChange = (id: string) => {
    const account = accounts.find((account) => account.appwriteItemId === id)!;

    setSeclected(account);
    const newUrl = formUrlQuery({
      params: searchParams.toString(),
      key: "id",
      value: id,
    });
    startTransition(() => {
      router.push(newUrl, { scroll: false });
    });

    if (setValue) {
      setValue("senderBank", id);
    }
  };

  return (
    <Select
      value={selected?.appwriteItemId ?? ""}
      onValueChange={(value) => value && handleBankChange(value)}
    >
      <SelectTrigger
        className={cn(
          "flex h-10! w-full items-center justify-between gap-3 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-16 text-gray-900 shadow-xs transition-colors hover:border-gray-400 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/20",
          otherStyles || "md:w-[300px]",
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Image
            src="/icons/credit-card.svg"
            width={20}
            height={20}
            alt="account"
          />
          <p className="line-clamp-1 text-left font-medium text-gray-900">
            {selected?.name}
          </p>
          {isPending && (
            <Loader2 className="ml-auto size-4 shrink-0 animate-spin text-blue-600" />
          )}
        </div>
      </SelectTrigger>
      <SelectContent
        align="start"
        side="bottom"
        sideOffset={6}
        alignItemWithTrigger={false}
        className="w-(--anchor-width)! rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
      >
        <SelectGroup className="p-0">
          <SelectLabel className="px-3 py-2 text-12 font-medium text-gray-500">
            Select a bank to display
          </SelectLabel>
          <div className="divide-y divide-gray-100">
            {accounts.map((account: Account) => (
              <SelectItem
                key={account.id}
                value={account.appwriteItemId}
                className="cursor-pointer rounded-lg px-3 py-2.5 transition-colors hover:bg-blue-25 focus:bg-blue-25 data-highlighted:bg-blue-25"
              >
                <div className="flex flex-col gap-0.5">
                  <p className="text-16 font-medium text-gray-900">
                    {account.name}
                  </p>
                  <p className="text-14 font-medium text-blue-600">
                    {formatAmount(account.currentBalance)}
                  </p>
                </div>
              </SelectItem>
            ))}
          </div>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
