"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import {
  PlaidLinkOnSuccess,
  PlaidLinkOptions,
  usePlaidLink,
} from "react-plaid-link";
import { useRouter } from "next/navigation";
import {
  createLinkToken,
  exchangePublicToken,
} from "@/lib/actions/user.actions";
import Image from "next/image";

const PlaidLink = ({ user, variant }: PlaidLinkProps) => {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getLinkToken = async () => {
      const data = await createLinkToken(user);
      setToken(data?.linkToken ?? "");
    };

    getLinkToken();
  }, [user]);

  const onSuccess = useCallback<PlaidLinkOnSuccess>(
    async (public_token: string | null) => {
      if (!public_token) return;
      setIsLoading(true);
      let didNavigate = false;

      try {
        await exchangePublicToken({
          publicToken: public_token,
          user,
        });

        didNavigate = true;
        router.push("/");
      } finally {
        if (!didNavigate) {
          setIsLoading(false);
        }
      }
    },
    [user, router],
  );

  const config: PlaidLinkOptions = {
    token: token || null,
    onSuccess,
  };

  const { open, ready } = usePlaidLink(config);

  return (
    <>
      {variant === "primary" ? (
        <Button
          className="plaidlink-primary"
          onClick={() => open()}
          disabled={!ready || isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="animate-spin" /> &nbsp; Connecting...
            </>
          ) : (
            "Connect Bank"
          )}
        </Button>
      ) : variant === "ghost" ? (
        <Button
          className="plaidlink-ghost"
          variant="ghost"
          onClick={() => open()}
          disabled={!ready || isLoading}
        >
          {isLoading ? (
            <Loader2 size={24} className="animate-spin text-blue-600" />
          ) : (
            <Image
              src={"/icons/connect-bank.svg"}
              alt="connect bank"
              width={24}
              height={24}
            />
          )}
          <p className="hidden text-[16px] font-semibold text-black-2 xl:block">
            {isLoading ? "Connecting..." : "Connect Bank"}
          </p>
        </Button>
      ) : (
        <Button
          className="plaidlink-default"
          onClick={() => open()}
          disabled={!ready || isLoading}
        >
          {isLoading ? (
            <Loader2 size={24} className="animate-spin text-blue-600" />
          ) : (
            <Image
              src={"/icons/connect-bank.svg"}
              alt="connect bank"
              width={24}
              height={24}
            />
          )}
          <p className="text-[16px] font-semibold text-black-2">
            {isLoading ? "Connecting..." : "Connect Bank"}
          </p>
        </Button>
      )}
    </>
  );
};

export default PlaidLink;
