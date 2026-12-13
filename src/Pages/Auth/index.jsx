
import React, { useState } from "react";
import FirstStep from "./FirstStep";
import ForgetPass from "./ForgetPass";

export default function Auth() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [pageType, setPageType] = useState("first");

  return (
    <>
      {pageType === "first" && (
        <FirstStep
          phoneNumber={phoneNumber}
          changePhoneNumber={setPhoneNumber}
          changePage={setPageType}
        />
      )}

      {pageType === "forget" && (
        <ForgetPass
          phoneNumber={phoneNumber}
          changePhoneNumber={setPhoneNumber}
          changePage={setPageType}
        />
      )}
    </>
  );
}
