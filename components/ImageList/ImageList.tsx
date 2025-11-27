'use client'

import {useState} from "react";
import Icon from "@/components/helpers/Icon";
import ImageCard from "@/components/ImageCard";

export default function ImageList() {
    const [listType, setListType] = useState<'list' | 'grid'>('list');
    return (
        <main className={'flex container flex-col gap-6'}>
            <div className={'gap-5 ml-auto hidden md:flex'}>
                <button type={"button"} onClick={() => setListType('grid')}>
                    <Icon name={'grid'}
                          className={`w-[22px] h-[22px] text-blue cursor-pointer ${listType === 'grid' ? '!text-gray !cursor-default' : ''}`}/>
                </button>
                <button type={"button"} onClick={() => setListType('list')}>
                    <Icon name={'list'}
                          className={`w-[22px] h-[22px] text-blue cursor-pointer ${listType === 'list' ? '!text-gray !cursor-default' : ''}`}/>
                </button>
            </div>
            <div className={`image-list ${listType}`}>
                {[...new Array(8)].map((_, i) => (
                    <ImageCard key={i} />
                ))}
            </div>
            <button className={'button w-[111px] mt-2 mx-auto'}>load more</button>
        </main>
    )
}