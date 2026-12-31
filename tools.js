// 新しい分野は category に追加。web は公開先のディレクトリ URL。
const tools = [
  {
    name: '翼データ自動生成ソフト', category: '翼設計', icon: 'generate',
    description: 'CSV・JSON・DAT から翼リブや板取りの DXF を生成します。',
    repo: 'tokutori/Wing_Data_Generator_As_DXF',
    web: 'https://tokutori.github.io/Wing_Data_Generator_As_DXF/',
    guide: 'https://github.com/tokutori/Wing_Data_Generator_As_DXF/blob/main/wing_dxf/INPUT_SPEC.md',
  },
  {
    name: 'DXF Checker', category: '翼設計', icon: 'compare',
    description: 'DXF を表示・計測し、2 つの図面を重ねて差分を確認します。',
    repo: 'tokutori/DXF_Checker',
    web: 'https://tokutori.github.io/DXF_Checker/',
    guide: 'https://github.com/tokutori/DXF_Checker#ウェブ版',
  },
];
