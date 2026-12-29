import styles from './Essays.module.css';

type Essay = {title:string; lead:string; body:string[]};
export function Essays({items}:{items:Essay[]}) {
 return <div className={styles.list}>{items.map((essay)=><details className={styles.essay} key={essay.title}>
  <summary><span className={styles.heading}><strong>{essay.title}</strong><span>{essay.lead}</span></span><span className={styles.toggle} aria-hidden="true"/></summary>
  <div className={styles.body}>{essay.body.map((p,i)=><p key={i}>{p}</p>)}{essay.title==='От счётной машины к компьютеру'&&<p className={styles.sources}>Источники: <a href="https://www.computerhistory.org/storageengine/punched-cards-control-jacquard-loom/" target="_blank" rel="noreferrer">Computer History Museum</a> · <a href="https://news.stanford.edu/stories/2005/06/youve-got-find-love-jobs-says" target="_blank" rel="noreferrer">Stanford Report</a></p>}</div>
 </details>)}</div>;
}
