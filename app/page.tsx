import ImageList from "@/components/ImageList/ImageList";
import Image from "next/image";
import Header from "@/components/layout/header/Header";

export default function Home() {
  return (
        <div className={'relative'}>
            <Image src={'/figure1.png'} alt={''} width={630} height={398} className={'absolute -z-[1] top-0 left-0 max-w-full max-xl:opacity-50'} />
            <Image src={'/figure2.png'} alt={''} width={210} height={368} className={'absolute -z-[1] bottom-0 right-0 max-w-full'} />

            <Header />
            <ImageList />

        </div>


  );
}
