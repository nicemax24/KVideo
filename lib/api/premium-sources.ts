import type { VideoSource } from '@/lib/types';

// Curated 2026-12-20: tested 198 sources from puppet680/KVideo-config + 335459215/kvideo-sources + existing list; kept fastest with search results and m3u8 play URLs.
export const PREMIUM_SOURCES: VideoSource[] = [
  { id: 'yutuzy3-com', name: '玉兔资源', baseUrl: 'https://yutuzy3.com/api.php/provide/vod/?ac=list', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 1 },
  { id: 'gdlsp', name: '香奶儿资源站', baseUrl: 'https://www.gdlsp.com/api/json.php', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 2 },
  { id: 'hsck', name: '黄色仓库', baseUrl: 'https://hsckzy.vip/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 3 },
  { id: 'pgxdy', name: '黄AVZY', baseUrl: 'https://www.pgxdy.com/api/json.php', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 4 },
  { id: 'doudou', name: '豆豆资源', baseUrl: 'https://api.douapi.cc/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 5 },
  { id: 'senlin', name: '森林资源', baseUrl: 'https://beiyong.slapibf.com/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 6 },
  { id: 'api-11bat-com', name: '辣椒2', baseUrl: 'http://api.11bat.com/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 7 },
  { id: 'jkun', name: 'jkun资源', baseUrl: 'https://jkunzyapi.com/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 8 },
  { id: 'didi', name: '滴滴资源', baseUrl: 'https://api.ddapi.cc/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 9 },
  { id: '155api-com', name: '155', baseUrl: 'https://155api.com/api.php/provide/vod/?ac=list', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 10 },
  { id: 'xingba111-com', name: '杏吧资源', baseUrl: 'https://xingba222.com/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 11 },
  { id: 'xrbsp', name: '淫水机资源站', baseUrl: 'https://www.xrbsp.com/api/json.php', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 12 },
  { id: 'xiaoji', name: '小鸡资源', baseUrl: 'https://api.xiaojizy.live/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 13 },
  { id: 'shayu', name: '鲨鱼资源', baseUrl: 'https://shayuapi.com/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 14 },
  { id: 'msnii', name: '美少女', baseUrl: 'https://www.msnii.com/api/json.php', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 15 },
  { id: 'lebo', name: '乐播资源', baseUrl: 'https://lbapi9.com/api.php/provide/vod', searchPath: '', detailPath: '', group: 'premium', enabled: true, priority: 16 },
];
