'use client';
import ClockArtwork from './ClockArtwork';
import MoonArtwork from './MoonArtwork';
import type {StudioCustomization} from '@/lib/studio-commerce';
import styles from './CustomBagPreview.module.css';

export default function CustomBagPreview({customization}:{customization:StudioCustomization}){
  return <div className={styles.preview} aria-label={customization.kind==='clock'?(customization.design.model==='stone'?'定制石间预览':'定制年轮预览'):'定制月映预览'}>{customization.kind==='clock'?<ClockArtwork design={customization.design}/>:<MoonArtwork design={customization.design} compact/>}</div>;
}
