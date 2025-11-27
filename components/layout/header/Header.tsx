'use client'
import Image from "next/image";
import Link from "next/link";
import {useState} from "react";
import DatePicker from "react-datepicker";
import Icon from "@/components/helpers/Icon";

export default function Header() {
    const [selectedDateFrom, setSelectedDateFrom] = useState<Date | null>(null);
    const [selectedDateTo, setSelectedDateTo] = useState<Date | null>(null);
    return (
        <header className={'bg-white-67 mb-6 min-h-[172px] py-4 flex items-center '}>
            <div className={'container '}>
                <div className={'pl-20 max-md1:pl-0 flex items-center gap-[86px] max-md1:gap-8 max-md:flex-col'}>
                    <Image src={'/logo.svg'} alt={'logo'} width={138} height={138}/>
                    <div className={'flex flex-col gap-4'}>
                        <div className={'flex items-center gap-4 max-sm:flex-col'}>
                            <h1 className={'font-montserrat font-medium text-[24px]'}>monblanproject</h1>
                            <div className={'border border-blue rounded-[2px] text-blue px-3 py-[6px]'}>Start on
                                17-02-2016
                            </div>
                        </div>
                        <div className={'flex items-center gap-4 max-md:justify-center max-sm:flex-col'}>
                            <Link href={'/'} className={'text-sm font-medium mr-3'}>
                                <span className={'font-bold'}>870</span> posts
                            </Link>
                            <Link href={'/'} className={'text-sm font-medium'}>
                                <span className={'font-bold'}>11,787</span> followers
                            </Link>
                            <Link href={'/'} className={'text-sm font-medium'}>
                                <span className={'font-bold'}>112</span> following
                            </Link>
                        </div>
                        <div className={'flex items-center gap-3 max-sm:flex-col'}>
                            <span>Date</span>
                            <div className={'flex items-center gap-6 max-sm:flex-col'}>
                                <div className={'relative'}>
                                    <DatePicker
                                        selected={selectedDateFrom}
                                        onChange={setSelectedDateFrom}
                                        isClearable
                                        showIcon
                                        dateFormat="dd_MM_yyyy"
                                        icon={
                                            <div
                                                className={'!w-[26px] !h-[26px] border-l border-l-gray-3 !p-0 flex items-center justify-center absolute right-0 top-0 bg-gray-6'}>
                                                <Icon name={'calendar'} className={'w-5 h-5 text-gray-4'}/>
                                            </div>
                                        }
                                        placeholderText="From"
                                    />
                                </div>
                                <div>
                                    <DatePicker
                                        selected={selectedDateTo}
                                        onChange={setSelectedDateTo}
                                        isClearable
                                        showIcon
                                        dateFormat="dd_MM_yyyy"
                                        icon={
                                            <div
                                                className={'!w-[26px] !h-[26px] border-l border-l-gray-3 !p-0 flex items-center justify-center absolute right-0 top-0 bg-gray-6'}>
                                                <Icon name={'calendar'} className={'w-5 h-5 text-gray-4'}/>
                                            </div>
                                        }
                                        placeholderText="To"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}