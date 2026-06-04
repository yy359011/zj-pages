
import fs from 'fs';

console.log('开始修改 SharedData.vue...');

// 读取 PersonalData.vue 作为基础
const personalData = fs.readFileSync('c:\\Users\\74739\\Desktop\\Trae\\ZJ\\src\\views\\PersonalData.vue', 'utf8');
let content = personalData;

// 1. 修改页面类名
content = content.replace(/personal-data-page/g, 'shared-data-page');

// 2. 修改标题和描述
content = content.replace(
  '&lt;h1 class="hero-title"&gt;个人数据管理&lt;/h1&gt;',
  '&lt;h1 class="hero-title"&gt;共享数据管理&lt;/h1&gt;'
);
content = content.replace(
  '&lt;p class="hero-description"&gt;用户个人录入、管理的所有数据的管理中心&lt;/p&gt;',
  '&lt;p class="hero-description"&gt;与团队成员共享的所有数据的管理中心&lt;/p&gt;'
);

// 3. 修改数据编号前缀
content = content.replace(/'FUNGI-/g, "'SHAR-FUNGI-");
content = content.replace(/'LICHEN-/g, "'SHAR-LICHEN-");
content = content.replace(/'STRAIN-/g, "'SHAR-STRAIN-");
content = content.replace(/'AMPLICON-/g, "'SHAR-AMPLICON-");
content = content.replace(/'Sample/g, "'SHAR-Sample");
content = content.replace(/'STR/g, "'SHAR-STR");

// 4. 在 categoryTabs 中添加"全部"选项
content = content.replace(
  `const categoryTabs = [
  { label: '真菌标本', value: 'fungi' },
  { label: '地衣标本', value: 'lichen' },
  { label: '菌种数据', value: 'strain' },
  { label: '扩增子数据', value: 'amplicon' }
]`,
  `const categoryTabs = [
  { label: '全部', value: 'all' },
  { label: '真菌标本', value: 'fungi' },
  { label: '地衣标本', value: 'lichen' },
  { label: '菌种数据', value: 'strain' },
  { label: '扩增子数据', value: 'amplicon' }
]`
);

// 5. 修改 dataTypeTab 初始值为 'all'
content = content.replace(
  "const dataTypeTab = ref('fungi')",
  "const dataTypeTab = ref('all')"
);

// 6. 修改 currentDataList computed，添加对 'all' 的处理
content = content.replace(
  `const currentDataList = computed(() => {
  const lists = {
    fungi: fungiList.value,
    lichen: lichenList.value,
    strain: strainList.value,
    amplicon: ampliconList.value
  }
  return lists[dataTypeTab.value] || []
})`,
  `const currentDataList = computed(() => {
  const lists = {
    fungi: fungiList.value,
    lichen: lichenList.value,
    strain: strainList.value,
    amplicon: ampliconList.value
  }
  if (dataTypeTab.value === 'all') {
    return [...fungiList.value, ...lichenList.value, ...strainList.value, ...ampliconList.value]
  }
  return lists[dataTypeTab.value] || []
})`
);

// 7. 修改 getTagLabel 以支持 'all' 类型
content = content.replace(
  `const getTagLabel = (item) => {
  const labels = {
    fungi: '真菌标本',
    lichen: '地衣标本',
    strain: '菌种数据',
    amplicon: '扩增子数据'
  }
  return labels[dataTypeTab.value] || '标本'
}`,
  `const getTagLabel = (item) => {
  if (dataTypeTab.value === 'all') {
    if (item.collectionNumber?.startsWith('SHAR-FUNGI-')) return '真菌标本'
    if (item.collectionNumber?.startsWith('SHAR-LICHEN-')) return '地衣标本'
    if (item.collectionNumber?.startsWith('SHAR-STRAIN-')) return '菌种数据'
    if (item.collectionNumber?.startsWith('SHAR-AMPLICON-')) return '扩增子数据'
    return '标本'
  }
  const labels = {
    fungi: '真菌标本',
    lichen: '地衣标本',
    strain: '菌种数据',
    amplicon: '扩增子数据'
  }
  return labels[dataTypeTab.value] || '标本'
}`
);

// 8. 添加调查路线数据和功能
const surveyRouteData = `
// 调查路线数据
const surveyRoutes = ref([
  { id:1, title:'云南大理苍山真菌调查路线', date:'2024-05-15', area:'云南省大理市', distance:'12.5km', points:28, creator:'张三', status:'shared', description:'本次调查主要覆盖苍山海拔2000-3200米区域，记录了大型真菌32科68属124种，其中包括多种珍稀药用真菌。' },
  { id:2, title:'四川卧龙自然保护区考察路线', date:'2024-06-20', area:'四川省阿坝州', distance:'18.2km', points:35, creator:'李四', status:'shared', description:'卧龙自然保护区调查路线，涵盖针阔叶混交林、暗针叶林等多种植被类型，采集真菌标本87份。' },
  { id:3, title:'福建武夷山自然保护区', date:'2024-07-08', area:'福建省南平市', distance:'8.3km', points:22, creator:'王五', status:'shared', description:'武夷山国家公园核心区域调查，重点关注红菇科、牛肝菌科等外生菌根真菌，记录物种丰富。' },
  { id:4, title:'长白山北坡森林生态系统调查', date:'2024-08-12', area:'吉林省延边州', distance:'15.8km', points:31, creator:'赵六', status:'shared', description:'长白山垂直植被带调查，从海拔700米到2100米，记录了不同海拔梯度的真菌群落分布特征。' }
])

const viewRouteDetail = (route) => {
  ElMessage.info(\`查看调查路线详情：\${route.title}\`)
}
`;

// 在合适的位置添加调查路线数据
const insertPoint = `// 分析功能
const showPhylogeneticTree = ref(false)
const showSurveyRoute = ref(false)`;
content = content.replace(insertPoint, insertPoint + surveyRouteData);

// 9. 修改调查路线模板部分
const oldSurveyTemplate = `      &lt;!-- 调查路线模块 --&gt;
      &lt;div v-else-if="mainTab === 'surveyRoute'" class="page-content"&gt;
        &lt;div class="survey-route-section"&gt;
          &lt;h3 class="section-title"&gt;调查路线&lt;/h3&gt;
          &lt;p class="section-description"&gt;导入 KML 文件，在地图上可视化展示调查路线信息&lt;/p&gt;
          
          &lt;div class="survey-route-content"&gt;
            &lt;div class="upload-area"&gt;
              &lt;el-upload
                class="route-upload"
                drag
                accept=".kml,.kmz"
                :auto-upload="false"
              &gt;
                &lt;el-icon size="64" color="#009B63"&gt;&lt;Upload /&gt;&lt;/el-icon&gt;
                &lt;p class="upload-text"&gt;将 KML 文件拖到此处，或&lt;em&gt;点击上传&lt;/em&gt;&lt;/p&gt;
                &lt;template #tip&gt;
                  &lt;div class="el-upload__tip"&gt;
                    支持 KML/KMZ 格式文件
                  &lt;/div&gt;
                &lt;/template&gt;
              &lt;/el-upload&gt;
            &lt;/div&gt;
            
            &lt;div class="map-placeholder-large"&gt;
              &lt;el-icon size="96" color="#009B63"&gt;&lt;Location /&gt;&lt;/el-icon&gt;
              &lt;p class="placeholder-text"&gt;地图可视化区域&lt;/p&gt;
            &lt;/div&gt;
          &lt;/div&gt;
        &lt;/div&gt;
      &lt;/div&gt;`;

const newSurveyTemplate = `      &lt;!-- 调查路线模块 --&gt;
      &lt;div v-else-if="mainTab === 'surveyRoute'" class="page-content"&gt;
        &lt;div class="survey-route-section"&gt;
          &lt;h3 class="section-title"&gt;调查路线&lt;/h3&gt;
          &lt;p class="section-description"&gt;个人共享的调查路线及信息&lt;/p&gt;
          
          &lt;div class="survey-route-list"&gt;
            &lt;div 
              v-for="route in surveyRoutes" 
              :key="route.id" 
              class="survey-route-card"
              @click="viewRouteDetail(route)"
            &gt;
              &lt;div class="route-header"&gt;
                &lt;div class="route-icon"&gt;
                  &lt;el-icon size="32" color="#009B63"&gt;&lt;Location /&gt;&lt;/el-icon&gt;
                &lt;/div&gt;
                &lt;div class="route-info"&gt;
                  &lt;h4 class="route-title"&gt;{{ route.title }}&lt;/h4&gt;
                  &lt;p class="route-date"&gt;{{ route.date }}&lt;/p&gt;
                &lt;/div&gt;
                &lt;div class="route-status" :class="route.status"&gt;
                  {{ route.status === 'shared' ? '已共享' : '草稿' }}
                &lt;/div&gt;
              &lt;/div&gt;
              
              &lt;div class="route-details"&gt;
                &lt;div class="route-detail-item"&gt;
                  &lt;span class="detail-label"&gt;区域：&lt;/span&gt;
                  &lt;span class="detail-value"&gt;{{ route.area }}&lt;/span&gt;
                &lt;/div&gt;
                &lt;div class="route-detail-item"&gt;
                  &lt;span class="detail-label"&gt;距离：&lt;/span&gt;
                  &lt;span class="detail-value"&gt;{{ route.distance }}&lt;/span&gt;
                &lt;/div&gt;
                &lt;div class="route-detail-item"&gt;
                  &lt;span class="detail-label"&gt;采集点：&lt;/span&gt;
                  &lt;span class="detail-value"&gt;{{ route.points }}个&lt;/span&gt;
                &lt;/div&gt;
                &lt;div class="route-detail-item"&gt;
                  &lt;span class="detail-label"&gt;共享人：&lt;/span&gt;
                  &lt;span class="detail-value"&gt;{{ route.creator }}&lt;/span&gt;
                &lt;/div&gt;
              &lt;/div&gt;
              
              &lt;div class="route-description"&gt;
                {{ route.description }}
              &lt;/div&gt;
            &lt;/div&gt;
            
            &lt;el-empty v-if="surveyRoutes.length === 0" description="暂无调查路线" /&gt;
          &lt;/div&gt;
        &lt;/div&gt;
      &lt;/div&gt;`;

content = content.replace(oldSurveyTemplate, newSurveyTemplate);

// 10. 添加调查路线卡片的样式
const surveyRouteStyles = `
.survey-route-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
  margin-top: 24px;
}

.survey-route-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  transition: all 0.3s ease;
}

.survey-route-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
  border-color: #009B63;
}

.route-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.route-icon {
  width: 60px;
  height: 60px;
  background: rgba(0, 155, 99, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.route-info {
  flex: 1;
}

.route-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 4px 0;
}

.route-date {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
}

.route-status {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  
  &.shared {
    background: rgba(0, 155, 99, 0.1);
    color: #009B63;
  }
}

.route-details {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

.route-detail-item {
  font-size: 13px;
}

.detail-label {
  color: #6b7280;
  margin-right: 4px;
}

.detail-value {
  color: #374151;
  font-weight: 500;
}

.route-description {
  font-size: 13px;
  color: #4b5563;
  line-height: 1.6;
  padding-top: 16px;
  border-top: 1px solid #f3f4f6;
}
`;

// 在 style 部分的末尾添加样式
const styleEnd = '</style>';
content = content.replace(styleEnd, surveyRouteStyles + styleEnd);

// 11. 保存文件
fs.writeFileSync('c:\\Users\\74739\\Desktop\\Trae\\ZJ\\src\\views\\SharedData.vue', content, 'utf8');

console.log('✅ SharedData.vue 修改完成！');
