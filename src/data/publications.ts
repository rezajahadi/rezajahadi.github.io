export const publications = [
  {
    title: 'Sparse Attention: A Co-Design Approach for Efficient Transformer Execution on Tensor Cores',
    authors: 'Reza Jahadi, Phil Munz, and Ehsan Atoofian',
    venue: 'IEEE 38th International System-on-Chip Conference (SOCC)',
    year: 2025,
    description: 'Prunes attention matrices into structured sparse patterns and extends GPU Tensor Cores to execute them efficiently. The paper reports 54.3% energy savings with negligible accuracy loss.',
    url: 'https://ieeexplore.ieee.org/abstract/document/11235365',
  },
  {
    title: 'Fused Tensor Core: A Hardware–Software Co-Design for Efficient Execution of Attentions on GPUs',
    authors: 'Reza Jahadi, Phil Munz, and Ehsan Atoofian',
    venue: 'IEEE Embedded Systems Letters',
    year: 2025,
    description: 'Reduces attention’s memory footprint through fusion and offloads certain non-MMA operations to Tensor Cores. The GPU co-design improved performance by 13.4% and reduced energy-delay by 18.3% on average compared with software-only optimization.',
    url: 'https://ieeexplore.ieee.org/document/11205900',
  },
  {
    title: 'Low-Power Register File for Tensor Cores',
    authors: 'Reza Jahadi and Ehsan Atoofian',
    venue: 'IEEE 15th International Green and Sustainable Computing Conference (IGSC)',
    year: 2024,
    description: 'A value-aware register file uses bit-level sparsity in CNNs to reduce leakage. LPS, LPS+, and PLPS+ SRAM cells achieve up to 77.3% power savings with negligible accuracy loss.',
    url: 'https://ieeexplore.ieee.org/abstract/document/10765817',
  },
  {
    title: 'PCTC: Hardware and Software Co-design for Pruned Capsule Networks on Tensor Cores',
    authors: 'Mohammad Hafezan, Reza Jahadi, and Ehsan Atoofian',
    venue: 'Euro-Par 2024: Parallel Processing',
    year: 2024,
    description: 'Combines redesigned matrix-vector execution with structured pruning for capsule layers on NVIDIA Tensor Cores. The paper reports up to 31% energy savings.',
    url: 'https://link.springer.com/chapter/10.1007/978-3-031-69766-1_14',
  },
];
