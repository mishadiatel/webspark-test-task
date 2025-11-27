import Image from "next/image";
import Icon from "@/components/helpers/Icon";

export default function ImageCard () {
    return (
        <div className={'image-card'}>
            <div className={'image-card__image'}>
                <Image src={'https://placehold.co/203.png'} alt={''} width={203} height={203} />
            </div>
            <div className={'image-card__content'}>
                <div className={'image-card__info'}>
                    <span>Today</span>

                    <div className={'image-card__actions'}>
                        <div className={'flex  items-center gap-[6px]'}>
                            <Icon name={'like'} className={'h-[18px] w-[18px]'}/>
                            <span>128</span>
                        </div>
                        <div className={'flex  items-center gap-[6px]'}>
                            <Icon name={'comment'} className={'h-[18px] w-[18px]'}/>
                            <span>31</span>
                        </div>
                    </div>
                </div>
                <div className={'image-card__info'}>
                    <span>9-08-2016</span>

                    <div className={'image-card__actions'}>
                        <div className={'flex items-center gap-[6px]'}>
                            <Icon name={'like'} className={'h-[18px] w-[18px]'}/>
                            <span>67</span>
                        </div>
                        <div className={'flex items-center gap-[6px]'}>
                            <Icon name={'comment'} className={'h-[18px] w-[18px]'}/>
                            <span>22</span>
                        </div>
                    </div>
                </div>
                <div className={'image-card__upload'}>
                    <span>Image upload</span>
                    <span>11-04-2016</span>
                </div>
            </div>

        </div>
    )
}