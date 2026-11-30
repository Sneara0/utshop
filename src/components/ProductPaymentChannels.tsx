import Image from "next/image";

export default function ProductPaymentChannels() {
  return (
    <section
      aria-label="Payment channels"
      className="ut-payment-channels"
    >
      <Image
        alt="Payment Channels banner showing card, mobile banking, internet banking, and e-wallet logos."
        className="ut-payment-channels-image"
        height={1784}
        src="/payment-options-banner.png"
        width={3678}
      />
    </section>
  );
}
