<template>
  <div class="entry-page">
    <div class="hero-section">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1 class="hero-title">标本信息录入</h1>
        <p class="hero-description">专业的真菌、地衣、菌种和扩增子数据管理平台，为科研工作者提供便捷的标本信息录入、管理和分析服务。</p>
      </div>
    </div>
    <div class="section">
      <div v-if="!showForm" class="entry-tabs-wrapper">
        <el-tabs v-model="activeTab" class="entry-tabs">
          <el-tab-pane label="真菌标本录入" name="fungi">
            <div class="table-view">
              <div class="table-header">
                <h3>真菌标本记录</h3>
                <div class="header-buttons">
                  <el-button type="primary" @click="openForm('fungi')">
                    <el-icon><Plus /></el-icon>新增
                  </el-button>
                </div>
              </div>
              <el-table :data="fungiRecords" style="width:100%" class="data-table">
                <el-table-column prop="id" label="ID" width="80" />
                <el-table-column prop="chineseName" label="中文名" width="150" />
                <el-table-column prop="latinName" label="拉丁名" min-width="180">
                  <template #default="{ row }">
                    <span class="latin-text">{{ row.latinName }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="collector" label="采集人" width="120" />
                <el-table-column prop="collectDate" label="采集日期" width="150" />
                <el-table-column prop="location" label="采集地" min-width="180" />
                <el-table-column label="操作" width="280" fixed="right">
                  <template #default="{ row }">
                    <el-button type="primary" size="small" @click="viewRecord('fungi', row)">查看</el-button>
                    <el-button type="primary" size="small" @click="editRecord('fungi', row)">编辑</el-button>
                    <el-button type="danger" size="small" @click="deleteRecord('fungi', row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <el-pagination v-model:current-page="fungiPage" :page-size="pageSize" :total="fungiRecords.length" :page-sizes="[10,20,50]" layout="total, sizes, prev, pager, next, jumper" class="pagination" />
            </div>
          </el-tab-pane>
          <el-tab-pane label="地衣标本录入" name="lichen">
            <div class="table-view">
              <div class="table-header">
                <h3>地衣标本记录</h3>
                <div class="header-buttons">
                  <el-button type="primary" @click="openForm('lichen')">
                    <el-icon><Plus /></el-icon>新增
                  </el-button>
                </div>
              </div>
              <el-table :data="lichenRecords" style="width:100%" class="data-table">
                <el-table-column prop="id" label="ID" width="80" />
                <el-table-column prop="collectionNumber" label="采集号" width="180" />
                <el-table-column prop="chineseName" label="中文名" width="150" />
                <el-table-column prop="latinName" label="拉丁名" min-width="180">
                  <template #default="{ row }">
                    <span class="latin-text">{{ row.latinName }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="collector" label="采集人" width="120" />
                <el-table-column prop="location" label="采集地" min-width="180" />
                <el-table-column label="操作" width="280" fixed="right">
                  <template #default="{ row }">
                    <el-button type="primary" size="small" @click="viewRecord('lichen', row)">查看</el-button>
                    <el-button type="primary" size="small" @click="editRecord('lichen', row)">编辑</el-button>
                    <el-button type="danger" size="small" @click="deleteRecord('lichen', row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <el-pagination v-model:current-page="lichenPage" :page-size="pageSize" :total="lichenRecords.length" :page-sizes="[10,20,50]" layout="total, sizes, prev, pager, next, jumper" class="pagination" />
            </div>
          </el-tab-pane>
          <el-tab-pane label="菌种数据录入" name="strain">
            <div class="table-view">
              <div class="table-header">
                <h3>菌种数据记录</h3>
                <div class="header-buttons">
                  <el-button type="primary" @click="openForm('strain')">
                    <el-icon><Plus /></el-icon>新增
                  </el-button>
                </div>
              </div>
              <el-table :data="strainRecords" style="width:100%" class="data-table">
                <el-table-column prop="id" label="ID" width="80" />
                <el-table-column prop="strainNo" label="菌株号" width="150" />
                <el-table-column prop="chineseName" label="中文名" width="150" />
                <el-table-column prop="genusName" label="属名" width="120" />
                <el-table-column prop="speciesEpithet" label="种名加词" width="150" />
                <el-table-column prop="mediumName" label="培养基" width="150" />
                <el-table-column label="操作" width="280" fixed="right">
                  <template #default="{ row }">
                    <el-button type="primary" size="small" @click="viewRecord('strain', row)">查看</el-button>
                    <el-button type="primary" size="small" @click="editRecord('strain', row)">编辑</el-button>
                    <el-button type="danger" size="small" @click="deleteRecord('strain', row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <el-pagination v-model:current-page="strainPage" :page-size="pageSize" :total="strainRecords.length" :page-sizes="[10,20,50]" layout="total, sizes, prev, pager, next, jumper" class="pagination" />
            </div>
          </el-tab-pane>
          <el-tab-pane label="扩增子数据录入" name="amplicon">
            <div class="table-view">
              <div class="table-header">
                <h3>扩增子数据记录</h3>
                <div class="header-buttons">
                  <el-button type="primary" @click="openForm('amplicon')">
                    <el-icon><Plus /></el-icon>新增
                  </el-button>
                </div>
              </div>
              <el-table :data="ampliconRecords" style="width:100%" class="data-table">
                <el-table-column prop="id" label="ID" width="80" />
                <el-table-column prop="dataSource" label="数据来源" width="120" />
                <el-table-column prop="sampleType" label="样品类型" width="120" />
                <el-table-column prop="collector" label="采集人" width="120" />
                <el-table-column prop="sampleNo" label="样品编号" width="180" />
                <el-table-column prop="asvNo" label="ASV编号" width="180" />
                <el-table-column prop="collectTime" label="采集时间" width="150" />
                <el-table-column prop="country" label="采集地-国家" width="120" />
                <el-table-column prop="province" label="采集地-省/直辖市" width="120" />
                <el-table-column prop="city" label="采集地-地州" width="120" />
                <el-table-column prop="district" label="采集地-区县" width="120" />
                <el-table-column prop="location" label="采集地-区县以下小地点" width="150" />
                <el-table-column prop="speciesName" label="物种名" width="150" />
                <el-table-column label="操作" width="280" fixed="right">
                  <template #default="{ row }">
                    <el-button type="primary" size="small" @click="viewRecord('amplicon', row)">查看</el-button>
                    <el-button type="primary" size="small" @click="editRecord('amplicon', row)">编辑</el-button>
                    <el-button type="danger" size="small" @click="deleteRecord('amplicon', row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <el-pagination v-model:current-page="ampliconPage" :page-size="pageSize" :total="ampliconRecords.length" :page-sizes="[10,20,50]" layout="total, sizes, prev, pager, next, jumper" class="pagination" />
            </div>
          </el-tab-pane>

        </el-tabs>
      </div>
      <div v-else class="form-view">
        <div class="form-header">
          <el-button @click="goBack"><el-icon><ArrowLeft /></el-icon>返回</el-button>
          <h2>{{ currentFormType === 'fungi' ? '真菌标本' : currentFormType === 'lichen' ? '地衣标本' : currentFormType === 'strain' ? '菌种数据' : '扩增子数据' }}{{ editingRecord ? '编辑' : '录入' }}</h2>
        </div>
        <div v-if="currentFormType === 'fungi'">
          <el-form ref="fungiFormRef" :model="formData" :rules="fungiRules" label-position="top" class="entry-form">
            <el-collapse v-model="expandedImages" accordion>
              <el-collapse-item title="标本图片上传" name="images">
                <div class="specimen-images-section">
                  <el-upload
                    class="upload-area"
                    :file-list="fungiImageFileList"
                    :auto-upload="false"
                    :on-change="handleFungiMultiUploadChange"
                    :on-remove="handleFungiPhotoRemove"
                    accept="image/*"
                    multiple
                    :limit="9"
                    list-type="picture-card"
                  >
                    <el-icon size="48" color="#009B63"><Upload /></el-icon>
                  </el-upload>
                  <div v-if="recognizedInfo" class="recognized-info">
                    <p><span>已识别信息：</span>经度 {{ recognizedInfo.longitude }}, 纬度 {{ recognizedInfo.latitude }}, 海拔 {{ recognizedInfo.altitude }}m</p>
                  </div>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedAttribution" accordion>
              <el-collapse-item title="归属信息" name="attribution">
                <div class="form-grid">
                  <el-form-item label="所属单位" prop="organization">
                    <el-input v-model="formData.organization" placeholder="请输入所属单位" class="form-control" />
                  </el-form-item>
                  <el-form-item label="所属团队" prop="team">
                    <el-select v-model="formData.team" placeholder="请选择所属团队" class="form-control" clearable>
                      <el-option label="真菌多样性研究组" value="真菌多样性研究组" />
                      <el-option label="地衣多样性研究组" value="地衣多样性研究组" />
                      <el-option label="微生物资源与生态研究组" value="微生物资源与生态研究组" />
                      <el-option label="分子系统学研究组" value="分子系统学研究组" />
                      <el-option label="菌物化学与生物学研究组" value="菌物化学与生物学研究组" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="所属项目" prop="project">
                    <el-select v-model="formData.project" placeholder="请选择所属项目" class="form-control" clearable>
                      <el-option label="无" value="无" />
                      <el-option label="中国真菌资源多样性调查" value="中国真菌资源多样性调查" />
                      <el-option label="青藏高原真菌多样性研究" value="青藏高原真菌多样性研究" />
                      <el-option label="西南地区大型真菌调查" value="西南地区大型真菌调查" />
                      <el-option label="珍稀濒危真菌保护研究" value="珍稀濒危真菌保护研究" />
                      <el-option label="菌物资源开发与利用" value="菌物资源开发与利用" />
                    </el-select>
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedBasic" accordion>
              <el-collapse-item title="基本信息" name="basic">
                <div class="form-grid">
                  <el-form-item label="标本类型" prop="entryType">
                    <el-select v-model="selectedEntryType" class="form-control" @change="handleEntryTypeChange" clearable>
                      <el-option label="采集标本录入" value="fungi-collect" />
                      <el-option label="馆藏标本录入" value="fungi-collection" />
                      <el-option label="文献标本录入" value="fungi-literature" />
                      <el-option label="使用上一条记录" value="use-previous" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="采集人" prop="collector">
                    <el-input v-model="formData.collector" placeholder="请输入采集人" class="form-control" @blur="generateCollectionNumber" />
                  </el-form-item>
                  <el-form-item label="采集号" prop="collectionNumber">
                    <el-input v-model="formData.collectionNumber" placeholder="自动生成" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集日期" prop="collectionDate">
                    <el-date-picker v-model="formData.collectionDate" type="date" placeholder="选择日期" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedLocation" accordion>
              <el-collapse-item title="采集地信息" name="location">
                <div class="form-grid">
                  <el-form-item label="国家" prop="country">
                    <el-input v-model="formData.country" placeholder="自动填充" class="form-control" readonly />
                  </el-form-item>
                  <el-form-item label="省份/直辖市" prop="province">
                    <el-input v-model="formData.province" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="地州" prop="city">
                    <el-input v-model="formData.city" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="区县" prop="district">
                    <el-input v-model="formData.district" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="乡镇" prop="town">
                    <el-input v-model="formData.town" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="小地点" prop="location">
                    <el-input v-model="formData.location" placeholder="请手动输入乡以下小地点" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="经度" prop="longitude">
                    <el-input v-model="formData.longitude" placeholder="请输入经度" class="form-control" @blur="reverseGeocode" />
                  </el-form-item>
                  <el-form-item label="纬度" prop="latitude">
                    <el-input v-model="formData.latitude" placeholder="请输入纬度" class="form-control" @blur="reverseGeocode" />
                  </el-form-item>
                  <el-form-item label="海拔" prop="altitude">
                    <el-input v-model="formData.altitude" placeholder="请输入海拔" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedHabitat" accordion>
              <el-collapse-item title="生境 / 基物 / 习性 / 价值" name="habitat">
                <div class="form-grid">
                  <el-form-item label="生境" prop="habitat">
                    <el-select v-model="formData.habitat" class="form-control" placeholder="请选择生境" clearable>
                      <el-option label="针叶林" value="针叶林" />
                      <el-option label="阔叶林" value="阔叶林" />
                      <el-option label="针阔混交林" value="针阔混交林" />
                      <el-option label="灌丛" value="灌丛" />
                      <el-option label="草坪" value="草坪" />
                      <el-option label="草原" value="草原" />
                      <el-option label="城市环境" value="城市环境" />
                      <el-option label="其它生境" value="其它生境" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="生境详细信息" prop="habitatRemark" v-if="formData.habitat">
                    <el-input v-model="formData.habitatRemark" placeholder="请输入生境的详细信息" class="form-control" />
                  </el-form-item>
                  <el-form-item label="基物" prop="substrate">
                    <el-select v-model="formData.substrate" class="form-control" placeholder="请选择基物" clearable>
                      <el-option label="腐殖质" value="腐殖质" />
                      <el-option label="裸土" value="裸土" />
                      <el-option label="倒木" value="倒木" />
                      <el-option label="树桩" value="树桩" />
                      <el-option label="落叶" value="落叶" />
                      <el-option label="粪生" value="粪生" />
                      <el-option label="虫生" value="虫生" />
                      <el-option label="火烧地" value="火烧地" />
                      <el-option label="活立木" value="活立木" />
                      <el-option label="岩石" value="岩石" />
                      <el-option label="其他" value="其他" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="基物详细信息" prop="substrateRemark" v-if="formData.substrate">
                    <el-input v-model="formData.substrateRemark" placeholder="请输入基物的详细信息" class="form-control" />
                  </el-form-item>
                  <el-form-item label="生长习性" prop="habit">
                    <el-select v-model="formData.habit" class="form-control" placeholder="请选择生长习性" clearable>
                      <el-option label="单生" value="单生" />
                      <el-option label="散生" value="散生" />
                      <el-option label="群生" value="群生" />
                      <el-option label="丛生" value="丛生" />
                      <el-option label="簇生" value="簇生" />
                      <el-option label="叠生" value="叠生" />
                      <el-option label="其他" value="其他" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="生长习性详细信息" prop="habitRemark" v-if="formData.habit">
                    <el-input v-model="formData.habitRemark" placeholder="请输入生长习性的详细信息" class="form-control" />
                  </el-form-item>
                  <el-form-item label="价值" prop="value">
                    <el-select v-model="formData.value" class="form-control" placeholder="请选择价值" clearable multiple>
                      <el-option label="食用" value="食用" />
                      <el-option label="药用" value="药用" />
                      <el-option label="有毒" value="有毒" />
                      <el-option label="可栽培" value="可栽培" />
                      <el-option label="食毒不明" value="食毒不明" />
                      <el-option label="其他" value="其他" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="价值详细信息" prop="valueRemark" v-if="formData.value && formData.value.includes('其他')">
                    <el-input v-model="formData.valueRemark" placeholder="请输入价值的详细信息" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedMorphology" accordion>
              <el-collapse-item title="形态特征" name="morphology">
                <div class="form-grid">
                  <el-form-item label="描述模板" prop="template">
                    <el-select v-model="selectedTemplate" class="form-control" placeholder="选择描述模板" @change="applyTemplate" clearable>
                      <el-option label="担子菌通用模板" value="basidiomycota" />
                      <el-option label="子囊菌通用模板" value="ascomycota" />
                      <el-option label="牛肝菌通用模板" value="boletus" />
                    </el-select>
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item prop="cap">
                    <template #label>
                      菌盖<span class="field-hint">(如菌盖形状、大小，表面特征等)</span>
                    </template>
                    <el-input v-model="formData.cap" placeholder="请输入菌盖特征" class="form-control" />
                  </el-form-item>
                  <el-form-item prop="capFlesh">
                    <template #label>
                      菌盖菌肉<span class="field-hint">(如菌盖厚度、颜色，受伤变色情况等)</span>
                    </template>
                    <el-input v-model="formData.capFlesh" placeholder="请输入菌盖菌肉特征" class="form-control" />
                  </el-form-item>
                  <el-form-item prop="gillsTubes">
                    <template #label>
                      菌褶(管)<span class="field-hint">(如菌管(褶)着生方式、颜色、菌管长度或菌褶宽度、菌褶边缘特征、菌褶密度、菌管孔直径、受伤变色情况等)</span>
                    </template>
                    <el-input v-model="formData.gillsTubes" placeholder="请输入菌褶(管)特征" class="form-control" />
                  </el-form-item>
                  <el-form-item prop="stem">
                    <template #label>
                      菌柄<span class="field-hint">(如菌柄形状、中生或偏生或无柄、中空与否、长度、直径、表面纹饰、菌柄基部菌丝特征等)</span>
                    </template>
                    <el-input v-model="formData.stem" placeholder="请输入菌柄特征" class="form-control" />
                  </el-form-item>
                  <el-form-item prop="stemFlesh">
                    <template #label>
                      菌柄菌肉<span class="field-hint">(如菌柄菌肉颜色、受伤变色情况等)</span>
                    </template>
                    <el-input v-model="formData.stemFlesh" placeholder="请输入菌柄菌肉特征" class="form-control" />
                  </el-form-item>
                  <el-form-item label="气味" prop="smell">
                    <el-input v-model="formData.smell" placeholder="请输入气味" class="form-control" />
                  </el-form-item>
                  <el-form-item label="其他" prop="otherFeatures">
                    <el-input v-model="formData.otherFeatures" placeholder="请输入其他特征" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedFieldRecords" accordion>
              <el-collapse-item title="野外记录" name="fieldRecords">
                <div class="form-grid">
                  <el-form-item label="种拉丁名" prop="speciesLatinName">
                    <el-input v-model="formData.fieldRecords.speciesLatinName" placeholder="请输入种拉丁名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="种中文名" prop="speciesChineseName">
                    <el-input v-model="formData.fieldRecords.speciesChineseName" placeholder="请输入种中文名" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedPreservation" accordion>
              <el-collapse-item title="标本保存类型" name="preservation">
                <div class="form-grid">
                  <el-form-item label="保存类型" prop="preservationType">
                    <el-select v-model="formData.preservationType" class="form-control" placeholder="请选择保存类型" clearable multiple>
                      <el-option label="烘干标本" value="烘干标本" />
                      <el-option label="分子材料" value="分子材料" />
                      <el-option label="冻存材料" value="冻存材料" />
                      <el-option label="菌种" value="菌种" />
                      <el-option label="其他" value="其他" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="其他保存类型说明" prop="preservationTypeRemark" v-if="formData.preservationType && formData.preservationType.includes('其他')">
                    <el-input v-model="formData.preservationTypeRemark" placeholder="请输入具体保存类型" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedNotes" accordion>
              <el-collapse-item title="野外备注" name="notes">
                <el-form-item label="野外备注" prop="fieldNotes">
                  <el-input v-model="formData.fieldNotes" type="textarea" :rows="3" placeholder="请输入野外备注" class="form-control" />
                </el-form-item>
              </el-collapse-item>
            </el-collapse>
            
            <div class="form-actions">
              <el-button size="large" @click="resetForm('fungi')">重置表单</el-button>
              <el-button type="success" size="large" @click="submitData('fungi')">提交数据</el-button>
              <el-button type="primary" size="large" @click="submitForm('fungi')">保存数据</el-button>
            </div>
          </el-form>
        </div>
        <div v-else-if="currentFormType === 'lichen'">
          <el-form ref="lichenFormRef" :model="lichenData" :rules="lichenRules" label-position="top" class="entry-form">
            <el-collapse v-model="expandedLichenImages">
              <el-collapse-item title="标本图片" name="images">
                <div class="specimen-images-section">
                  <el-upload
                    class="upload-area"
                    :file-list="lichenImageFileList"
                    :action="''"
                    :auto-upload="false"
                    :on-change="handleLichenMultiUploadChange"
                    :on-remove="handleLichenPhotoRemove"
                    accept="image/*"
                    multiple
                    :limit="9"
                    list-type="picture-card"
                  >
                    <el-icon size="48" color="#009B63"><Upload /></el-icon>
                  </el-upload>
                  <div v-if="lichenRecognizedInfo" class="recognized-info">
                    <p><span>已识别信息：</span>经度 {{ lichenRecognizedInfo.longitude }}, 纬度 {{ lichenRecognizedInfo.latitude }}, 海拔 {{ lichenRecognizedInfo.altitude }}m</p>
                  </div>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedLichenAttribution">
              <el-collapse-item title="归属信息" name="attribution">
                <div class="form-grid">
                  <el-form-item label="所属单位" prop="organization">
                    <el-input v-model="lichenData.organization" placeholder="请输入所属单位" class="form-control" />
                  </el-form-item>
                  <el-form-item label="所属团队" prop="team">
                    <el-select v-model="lichenData.team" placeholder="请选择所属团队" class="form-control" clearable>
                      <el-option label="真菌多样性研究组" value="真菌多样性研究组" />
                      <el-option label="地衣多样性研究组" value="地衣多样性研究组" />
                      <el-option label="微生物资源与生态研究组" value="微生物资源与生态研究组" />
                      <el-option label="分子系统学研究组" value="分子系统学研究组" />
                      <el-option label="菌物化学与生物学研究组" value="菌物化学与生物学研究组" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="所属项目" prop="project">
                    <el-select v-model="lichenData.project" placeholder="请选择所属项目" class="form-control" @change="generateLichenCollectionNumber" clearable>
                      <el-option label="无" value="无" />
                      <el-option label="中国真菌资源多样性调查" value="CFDI" />
                      <el-option label="青藏高原真菌多样性研究" value="QTFDI" />
                      <el-option label="西南地区大型真菌调查" value="SWLMFI" />
                      <el-option label="珍稀濒危真菌保护研究" value="RFEFP" />
                      <el-option label="菌物资源开发与利用" value="MRDU" />
                    </el-select>
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedLichenBasic">
              <el-collapse-item title="基本信息" name="basic">
                <div class="form-grid">
                  <el-form-item label="采集人" prop="collector">
                    <el-input v-model="lichenData.collector" placeholder="请输入采集人" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集号" prop="collectionNumber">
                    <el-input v-model="lichenData.collectionNumber" placeholder="选择项目后自动生成" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集日期" prop="collectionDate">
                    <el-date-picker v-model="lichenData.collectionDate" type="date" placeholder="选择日期" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedLichenLocation">
              <el-collapse-item title="采集地信息" name="location">
                <div class="form-grid">
                  <el-form-item label="国家" prop="country">
                    <el-input v-model="lichenData.country" placeholder="自动填充" class="form-control" readonly />
                  </el-form-item>
                  <el-form-item label="省份/直辖市" prop="province">
                    <el-input v-model="lichenData.province" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="地州" prop="city">
                    <el-input v-model="lichenData.city" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="区县" prop="district">
                    <el-input v-model="lichenData.district" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="乡镇" prop="town">
                    <el-input v-model="lichenData.town" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="小地点" prop="location">
                    <el-input v-model="lichenData.location" placeholder="请输入小地点" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="经度" prop="longitude">
                    <el-input v-model="lichenData.longitude" placeholder="请输入经度" class="form-control" @blur="reverseGeocodeLichen" />
                  </el-form-item>
                  <el-form-item label="纬度" prop="latitude">
                    <el-input v-model="lichenData.latitude" placeholder="请输入纬度" class="form-control" @blur="reverseGeocodeLichen" />
                  </el-form-item>
                  <el-form-item label="海拔" prop="altitude">
                    <el-input v-model="lichenData.altitude" placeholder="请输入海拔" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedLichenRecords">
              <el-collapse-item title="野外记录" name="records">
                <div class="form-grid">
                  <el-form-item label="拉丁名" prop="latinName">
                    <el-input v-model="lichenData.latinName" placeholder="请输入拉丁名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="中文名" prop="chineseName">
                    <el-input v-model="lichenData.chineseName" placeholder="请输入中文名" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedLichenHabitat">
              <el-collapse-item title="生境" name="habitat">
                <div class="form-grid">
                  <el-form-item label="生境" prop="habitat">
                    <el-select v-model="lichenData.habitat" class="form-control" placeholder="请选择生境" clearable>
                      <el-option label="石生生境" value="石生生境" />
                      <el-option label="树生生境" value="树生生境" />
                      <el-option label="土生生境" value="土生生境" />
                      <el-option label="其他" value="其他" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="生境详细信息" prop="habitatRemark" v-if="lichenData.habitat">
                    <el-input v-model="lichenData.habitatRemark" placeholder="请输入生境的详细信息" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedLichenNotes">
              <el-collapse-item title="野外备注" name="notes">
                <el-form-item label="野外备注" prop="remarks">
                  <el-input v-model="lichenData.remarks" type="textarea" :rows="3" placeholder="请输入野外备注" class="form-control" />
                </el-form-item>
              </el-collapse-item>
            </el-collapse>
            <div class="form-actions">
              <el-button size="large" @click="resetForm('lichen')">重置表单</el-button>
              <el-button type="success" size="large" @click="submitData('lichen')">提交数据</el-button>
              <el-button type="primary" size="large" @click="submitForm('lichen')">保存数据</el-button>
            </div>
          </el-form>
        </div>
        <div v-else-if="currentFormType === 'strain'">
          <el-form ref="strainFormRef" :model="strainData" :rules="strainRules" label-position="top" class="entry-form">
            <el-collapse v-model="expandedStrainImages" accordion>
              <el-collapse-item title="菌种图片" name="images">
                <div class="specimen-images-section">
                  <el-upload
                    class="upload-area"
                    :file-list="strainImageFileList"
                    :action="''"
                    :auto-upload="false"
                    :on-change="handleStrainMultiUploadChange"
                    :on-remove="handleStrainPhotoRemove"
                    accept="image/*"
                    multiple
                    :limit="9"
                    list-type="picture-card"
                  >
                    <el-icon size="48" color="#009B63"><Upload /></el-icon>
                  </el-upload>
                  <div v-if="strainRecognizedInfo" class="recognized-info">
                    <p><span>已识别信息：</span>经度 {{ strainRecognizedInfo.longitude }}, 纬度 {{ strainRecognizedInfo.latitude }}, 海拔 {{ strainRecognizedInfo.altitude }}m</p>
                  </div>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedStrainAttribution" accordion>
              <el-collapse-item title="归属信息" name="attribution">
                <div class="form-grid">
                  <el-form-item label="所属单位" prop="organization">
                    <el-input v-model="strainData.organization" placeholder="请输入所属单位" class="form-control" />
                  </el-form-item>
                  <el-form-item label="所属团队" prop="team">
                    <el-select v-model="strainData.team" placeholder="请选择所属团队" class="form-control" clearable>
                      <el-option label="真菌多样性研究组" value="真菌多样性研究组" />
                      <el-option label="地衣多样性研究组" value="地衣多样性研究组" />
                      <el-option label="微生物资源与生态研究组" value="微生物资源与生态研究组" />
                      <el-option label="分子系统学研究组" value="分子系统学研究组" />
                      <el-option label="菌物化学与生物学研究组" value="菌物化学与生物学研究组" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="所属项目" prop="project">
                    <el-select v-model="strainData.project" placeholder="请选择所属项目" class="form-control" clearable>
                      <el-option label="无" value="无" />
                      <el-option label="中国真菌资源多样性调查" value="中国真菌资源多样性调查" />
                      <el-option label="青藏高原真菌多样性研究" value="青藏高原真菌多样性研究" />
                      <el-option label="西南地区大型真菌调查" value="西南地区大型真菌调查" />
                      <el-option label="珍稀濒危真菌保护研究" value="珍稀濒危真菌保护研究" />
                      <el-option label="菌物资源开发与利用" value="菌物资源开发与利用" />
                    </el-select>
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedStrainBasic" accordion>
              <el-collapse-item title="基本信息" name="basic">
                <div class="form-grid">
                  <el-form-item label="采集人" prop="collector">
                    <el-input v-model="strainData.collector" placeholder="请输入采集人" class="form-control" @blur="generateStrainCollectionNumber" />
                  </el-form-item>
                  <el-form-item label="采集号" prop="collectionNumber">
                    <el-input v-model="strainData.collectionNumber" placeholder="自动生成" class="form-control" />
                  </el-form-item>
                  <el-form-item label="拉丁学名" prop="latinName">
                    <el-input v-model="strainData.latinName" placeholder="请输入拉丁学名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集日期" prop="collectionDate">
                    <el-date-picker v-model="strainData.collectionDate" type="date" placeholder="选择采集日期" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedStrainLocation" accordion>
              <el-collapse-item title="采集地信息" name="location">
                <div class="form-grid">
                  <el-form-item label="国家" prop="country">
                    <el-input v-model="strainData.country" placeholder="自动填充" class="form-control" readonly />
                  </el-form-item>
                  <el-form-item label="省份/直辖市" prop="province">
                    <el-input v-model="strainData.province" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="地州" prop="city">
                    <el-input v-model="strainData.city" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="区县" prop="district">
                    <el-input v-model="strainData.district" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="乡镇" prop="town">
                    <el-input v-model="strainData.town" placeholder="自动填充" class="form-control" />
                  </el-form-item>
                  <el-form-item label="小地点" prop="location">
                    <el-input v-model="strainData.location" placeholder="请输入小地点" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="经度" prop="longitude">
                    <el-input v-model="strainData.longitude" placeholder="请输入经度" class="form-control" @blur="reverseGeocodeStrain" />
                  </el-form-item>
                  <el-form-item label="纬度" prop="latitude">
                    <el-input v-model="strainData.latitude" placeholder="请输入纬度" class="form-control" @blur="reverseGeocodeStrain" />
                  </el-form-item>
                  <el-form-item label="海拔" prop="altitude">
                    <el-input v-model="strainData.altitude" placeholder="请输入海拔" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedStrainCulture" accordion>
              <el-collapse-item title="培养信息" name="culture">
                <div class="form-grid">
                  <el-form-item label="培养基类型" prop="mediumType">
                    <el-input v-model="strainData.mediumType" placeholder="请输入培养基类型" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid-full">
                  <el-form-item label="培养基详细配方">
                    <el-input v-model="strainData.mediumFormula" type="textarea" rows="4" placeholder="请输入培养基详细配方" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="培养温度" prop="cultureTemp">
                    <el-input v-model="strainData.cultureTemp" placeholder="请输入培养温度" class="form-control" />
                  </el-form-item>
                  <el-form-item label="资源保藏类型" prop="preservationType">
                    <el-select v-model="strainData.preservationType" placeholder="请选择资源保藏类型" class="form-control" clearable>
                      <el-option label="培养物" value="culture" />
                      <el-option label="二元培养物" value="binary_culture" />
                      <el-option label="基因材料" value="genetic_material" />
                      <el-option label="其他" value="preservation_type_other" />
                    </el-select>
                  </el-form-item>
                  <el-form-item v-if="strainData.preservationType === 'preservation_type_other'" label="其他保藏类型说明" prop="preservationTypeRemark">
                    <el-input v-model="strainData.preservationTypeRemark" placeholder="请输入其他保藏类型说明" class="form-control" />
                  </el-form-item>
                  <el-form-item label="保存方法" prop="preservationMethod">
                    <el-select v-model="strainData.preservationMethod" placeholder="请选择保存方法" class="form-control" clearable>
                      <el-option label="定期移植法" value="regular_transplant" />
                      <el-option label="液体石蜡覆盖法" value="paraffin_overlay" />
                      <el-option label="沙土管保藏法" value="sand_tube" />
                      <el-option label="-80℃甘油冻存法" value="glycerol_freeze" />
                      <el-option label="冷冻干燥保藏法" value="freeze_drying" />
                      <el-option label="液氮超低温保藏法" value="liquid_nitrogen" />
                      <el-option label="其他" value="preservation_method_other" />
                    </el-select>
                  </el-form-item>
                  <el-form-item v-if="strainData.preservationMethod === 'preservation_method_other'" label="其他保存方法说明" prop="preservationMethodRemark">
                    <el-input v-model="strainData.preservationMethodRemark" placeholder="请输入其他保存方法说明" class="form-control" />
                  </el-form-item>
                  <el-form-item label="实物状态" prop="physicalStatus">
                    <el-select v-model="strainData.physicalStatus" placeholder="请选择实物状态" class="form-control" clearable>
                      <el-option label="活培养物" value="living_culture" />
                      <el-option label="冻存菌液" value="frozen_stock" />
                      <el-option label="冻干制品" value="lyophilized" />
                      <el-option label="干燥孢子/沙土管" value="dry_spore" />
                      <el-option label="弱活待复苏" value="weak" />
                      <el-option label="失活/灭活" value="inactivated" />
                      <el-option label="损坏/丢失" value="damaged" />
                      <el-option label="其他" value="other" />
                    </el-select>
                  </el-form-item>
                  <el-form-item v-if="strainData.physicalStatus === 'other'" label="其他状态说明" prop="physicalStatusRemark">
                    <el-input v-model="strainData.physicalStatusRemark" placeholder="请输入其他状态说明" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-model="expandedStrainNotes" accordion>
              <el-collapse-item title="野外备注" name="notes">
                <el-form-item label="野外备注" prop="remarks">
                  <el-input v-model="strainData.remarks" type="textarea" :rows="3" placeholder="请输入野外备注" class="form-control" />
                </el-form-item>
              </el-collapse-item>
            </el-collapse>
            <div class="form-actions">
              <el-button size="large" @click="resetForm('strain')">重置表单</el-button>
              <el-button type="success" size="large" @click="submitData('strain')">提交数据</el-button>
              <el-button type="primary" size="large" @click="submitForm('strain')">保存数据</el-button>
            </div>
          </el-form>
        </div>
        <div v-else-if="currentFormType === 'amplicon'">
          <el-form ref="ampliconFormRef" :model="ampliconData" :rules="ampliconRules" label-position="top" class="entry-form">
            <el-collapse v-model="expandedAmpliconBasic" accordion>
              <el-collapse-item title="基本信息" name="basic">
                <div class="form-grid">
                  <el-form-item label="数据来源" prop="dataSource">
                    <el-select v-model="ampliconData.dataSource" placeholder="请选择数据来源" class="form-control" clearable>
                      <el-option label="文献" value="文献" />
                      <el-option label="标本" value="标本" />
                      <el-option label="现场采集" value="现场采集" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="样品类型" prop="sampleType">
                    <el-select v-model="ampliconData.sampleType" placeholder="请选择样品类型" class="form-control" clearable>
                      <el-option label="土壤" value="土壤" />
                      <el-option label="树叶" value="树叶" />
                      <el-option label="水" value="水" />
                      <el-option label="其他" value="其他" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="采集人" prop="collector">
                    <el-input v-model="ampliconData.collector" placeholder="请输入采集人" class="form-control" />
                  </el-form-item>
                  <el-form-item label="样品编号" prop="sampleNo">
                    <el-input v-model="ampliconData.sampleNo" placeholder="请输入样品编号" class="form-control" />
                  </el-form-item>
                  <el-form-item label="ASV编号" prop="asvNo">
                    <el-input v-model="ampliconData.asvNo" placeholder="请输入ASV编号" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集时间" prop="collectTime">
                    <el-date-picker v-model="ampliconData.collectTime" type="date" placeholder="选择采集时间" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedAmpliconLocation" accordion>
              <el-collapse-item title="采集地信息" name="location">
                <div class="form-grid">
                  <el-form-item label="采集地-国家" prop="country">
                    <el-input v-model="ampliconData.country" placeholder="请输入国家" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集地-省/直辖市" prop="province">
                    <el-input v-model="ampliconData.province" placeholder="请输入省/直辖市" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集地-地州" prop="city">
                    <el-input v-model="ampliconData.city" placeholder="请输入地州" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集地-区县" prop="district">
                    <el-input v-model="ampliconData.district" placeholder="请输入区县" class="form-control" />
                  </el-form-item>
                  <el-form-item label="采集地-区县以下小地点" prop="location">
                    <el-input v-model="ampliconData.location" placeholder="请输入小地点" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="经度" prop="longitude">
                    <el-input v-model="ampliconData.longitude" placeholder="请输入经度" class="form-control" />
                  </el-form-item>
                  <el-form-item label="纬度" prop="latitude">
                    <el-input v-model="ampliconData.latitude" placeholder="请输入纬度" class="form-control" />
                  </el-form-item>
                  <el-form-item label="海拔(m)" prop="altitude">
                    <el-input v-model="ampliconData.altitude" placeholder="请输入海拔" class="form-control" />
                  </el-form-item>
                  <el-form-item label="生境" prop="habitat">
                    <el-input v-model="ampliconData.habitat" placeholder="请输入生境" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedAmpliconTaxonomy" accordion>
              <el-collapse-item title="物种分类信息" name="taxonomy">
                <div class="form-grid">
                  <el-form-item label="物种名" prop="speciesName">
                    <el-input v-model="ampliconData.speciesName" placeholder="请输入物种名" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="属拉丁名" prop="genusLatin">
                    <el-input v-model="ampliconData.genusLatin" placeholder="请输入属拉丁名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="属中文名" prop="genusChinese">
                    <el-input v-model="ampliconData.genusChinese" placeholder="请输入属中文名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="科拉丁名" prop="familyLatin">
                    <el-input v-model="ampliconData.familyLatin" placeholder="请输入科拉丁名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="科中文名" prop="familyChinese">
                    <el-input v-model="ampliconData.familyChinese" placeholder="请输入科中文名" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="目拉丁名" prop="orderLatin">
                    <el-input v-model="ampliconData.orderLatin" placeholder="请输入目拉丁名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="目中文名" prop="orderChinese">
                    <el-input v-model="ampliconData.orderChinese" placeholder="请输入目中文名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="纲拉丁名" prop="classLatin">
                    <el-input v-model="ampliconData.classLatin" placeholder="请输入纲拉丁名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="纲中文名" prop="classChinese">
                    <el-input v-model="ampliconData.classChinese" placeholder="请输入纲中文名" class="form-control" />
                  </el-form-item>
                </div>
                <div class="form-grid">
                  <el-form-item label="门拉丁名" prop="phylumLatin">
                    <el-input v-model="ampliconData.phylumLatin" placeholder="请输入门拉丁名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="门中文名" prop="phylumChinese">
                    <el-input v-model="ampliconData.phylumChinese" placeholder="请输入门中文名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="界拉丁名" prop="kingdomLatin">
                    <el-input v-model="ampliconData.kingdomLatin" placeholder="请输入界拉丁名" class="form-control" />
                  </el-form-item>
                  <el-form-item label="界中文名" prop="kingdomChinese">
                    <el-input v-model="ampliconData.kingdomChinese" placeholder="请输入界中文名" class="form-control" />
                  </el-form-item>
                </div>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedAmpliconSequence" accordion>
              <el-collapse-item title="序列信息" name="sequence">
                <el-form-item label="ITS1序列" prop="its1Sequence">
                  <el-input v-model="ampliconData.its1Sequence" type="textarea" :rows="3" placeholder="请输入ITS1序列" class="form-control" />
                </el-form-item>
                <el-form-item label="ITS2序列" prop="its2Sequence">
                  <el-input v-model="ampliconData.its2Sequence" type="textarea" :rows="3" placeholder="请输入ITS2序列" class="form-control" />
                </el-form-item>
                <el-form-item label="ITS序列" prop="itsSequence">
                  <el-input v-model="ampliconData.itsSequence" type="textarea" :rows="3" placeholder="请输入ITS序列" class="form-control" />
                </el-form-item>
              </el-collapse-item>
            </el-collapse>
            
            <el-collapse v-model="expandedAmpliconNotes" accordion>
              <el-collapse-item title="备注" name="notes">
                <el-form-item label="备注" prop="remarks">
                  <el-input v-model="ampliconData.remarks" type="textarea" :rows="3" placeholder="请输入备注" class="form-control" />
                </el-form-item>
              </el-collapse-item>
            </el-collapse>
            
            <div class="form-actions">
              <el-button size="large" @click="resetForm('amplicon')">重置表单</el-button>
              <el-button type="success" size="large" @click="submitData('amplicon')">提交数据</el-button>
              <el-button type="primary" size="large" @click="submitForm('amplicon')">保存数据</el-button>
            </div>
          </el-form>
        </div>

      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage, ElMessageBox, ElUpload } from 'element-plus';
import { Plus, ArrowLeft, Picture, Delete, Upload } from '@element-plus/icons-vue';

const route = useRoute();
const router = useRouter();

const activeTab = ref('fungi');
const showForm = ref(false);
const currentFormType = ref('');
const editingRecord = ref(null);

const pageSize = ref(10);
const fungiPage = ref(1);
const lichenPage = ref(1);
const strainPage = ref(1);
const ampliconPage = ref(1);

const fungiRecords = ref([
  { id:1, chineseName:'松茸', latinName:'Tricholoma matsutake', collector:'采集人1', collectDate:'2024-01-15', location:'云南昆明' },
  { id:2, chineseName:'鸡枞', latinName:'Termitomyces albuminosus', collector:'采集人2', collectDate:'2024-02-20', location:'云南大理' },
  { id:3, chineseName:'冬虫夏草', latinName:'Ophiocordyceps sinensis', collector:'采集人3', collectDate:'2024-03-10', location:'西藏拉萨' }
]);
const lichenRecords = ref([
  { id:1, collectionNumber:'CFDI-202401-0001', chineseName:'松萝', latinName:'Usnea diffracta', collector:'采集人1', location:'云南大理' },
  { id:2, collectionNumber:'CFDI-202401-0002', chineseName:'石耳', latinName:'Umbilicaria esculenta', collector:'采集人2', location:'四川阿坝' }
]);
const strainRecords = ref([
  { id:1, strainNo:'STR2024001', chineseName:'酿酒酵母', genusName:'Saccharomyces', speciesEpithet:'cerevisiae', mediumName:'YPD培养基' },
  { id:2, strainNo:'STR2024002', chineseName:'黑曲霉', genusName:'Aspergillus', speciesEpithet:'niger', mediumName:'PDA培养基' }
]);
const ampliconRecords = ref([
  { 
    id:1, 
    dataSource:'文献',
    sampleType:'土壤',
    collector:'张三',
    sampleNo:'Zhang2024-001',
    asvNo:'Zhang2024-001-ASV001',
    collectTime:'2024-01-15',
    country:'中国',
    province:'云南省',
    city:'昆明市',
    district:'五华区',
    location:'华山街道',
    longitude:'102.71',
    latitude:'25.04',
    altitude:'1900',
    habitat:'森林',
    speciesName:'Tricholoma matsutake',
    genusLatin:'Tricholoma',
    genusChinese:'口蘑属',
    familyLatin:'Tricholomataceae',
    familyChinese:'口蘑科',
    orderLatin:'Agaricales',
    orderChinese:'伞菌目',
    classLatin:'Agaricomycetes',
    classChinese:'伞菌纲',
    phylumLatin:'Basidiomycota',
    phylumChinese:'担子菌门',
    kingdomLatin:'Fungi',
    kingdomChinese:'真菌界',
    its1Sequence:'GCATATCAATAAGCGGAGGAAAAGAAACCAACCGGAGG',
    its2Sequence:'TTGGTATCGGAAGAACGCAGCGAAATGCGATAAGTAATGTGA',
    itsSequence:'GCATATCAATAAGCGGAGGAAAAGAAACCAACCGGAGG...TTGGTATCGGAAGAACGCAGCGAAATGCGATAAGTAATGTGA'
  },
  { 
    id:2, 
    dataSource:'文献',
    sampleType:'树叶',
    collector:'李四',
    sampleNo:'Li2024-001',
    asvNo:'Li2024-001-ASV002',
    collectTime:'2024-02-20',
    country:'中国',
    province:'四川省',
    city:'成都市',
    district:'锦江区',
    location:'春熙路街道',
    longitude:'104.07',
    latitude:'30.66',
    altitude:'500',
    habitat:'园林',
    speciesName:'Aspergillus niger',
    genusLatin:'Aspergillus',
    genusChinese:'曲霉属',
    familyLatin:'Aspergillaceae',
    familyChinese:'曲霉科',
    orderLatin:'Eurotiales',
    orderChinese:'散囊菌目',
    classLatin:'Eurotiomycetes',
    classChinese:'散囊菌纲',
    phylumLatin:'Ascomycota',
    phylumChinese:'子囊菌门',
    kingdomLatin:'Fungi',
    kingdomChinese:'真菌界',
    its1Sequence:'ATCATGTTTGCTTTGGCGGGGTAGCTCCCGCCAAAGCCCA',
    its2Sequence:'AGTTTGATGGTGAATCTTCGGCTTCGGCTCGCGGGTCGCG',
    itsSequence:'ATCATGTTTGCTTTGGCGGGGTAGCTCCCGCCAAAGCCCA...AGTTTGATGGTGAATCTTCGGCTTCGGCTCGCGGGTCGCG'
  }
]);

const uploadedImage = ref('');
const recognizedInfo = ref(null);
const specimenImages = ref([]);
const fungiImageFileList = ref([]);

const expandedImages = ref([]);
const expandedAttribution = ref([]);
const expandedBasic = ref([]);
const expandedLocation = ref([]);
const expandedHabitat = ref([]);
const expandedMorphology = ref([]);
const expandedFieldRecords = ref([]);
const expandedPreservation = ref([]);
const expandedNotes = ref([]);
const expandedStrainImages = ref([]);
const expandedStrainAttribution = ref([]);
const expandedStrainBasic = ref([]);
const expandedStrainLocation = ref([]);
const expandedStrainCulture = ref([]);
const expandedStrainNotes = ref([]);
const expandedLichenImages = ref([]);
const expandedLichenAttribution = ref([]);
const expandedLichenBasic = ref([]);
const expandedLichenLocation = ref([]);
const expandedLichenHabitat = ref([]);
const expandedLichenRecords = ref([]);
const expandedLichenNotes = ref([]);
const lichenUploadedImage = ref('');
const lichenImages = ref([]);
const lichenImageFileList = ref([]);
const strainUploadedImage = ref('');
const strainImages = ref([]);
const strainImageFileList = ref([]);
const ampliconUploadedImage = ref('');
const ampliconImages = ref([]);
const ampliconImageFileList = ref([]);
const expandedAmpliconBasic = ref([]);
const expandedAmpliconLocation = ref([]);
const expandedAmpliconTaxonomy = ref([]);
const expandedAmpliconSequence = ref([]);
const expandedAmpliconNotes = ref([]);
const formData = reactive({
  organization:'', scientificName:'', collector:'', team:'', project:'', collectionNumber:'', collectionDate:'',
  country:'', province:'', city:'', district:'', town:'', location:'', longitude:'', latitude:'', altitude:'',
  habitat:'', habitatRemark:'', substrate:'', substrateRemark:'', habit:'', habitRemark:'', value:[], valueRemark:'', cap:'', capFlesh:'', gillsTubes:'', stem:'', stemFlesh:'', smell:'', otherFeatures:'',
  fieldRecords: { speciesLatinName:'', speciesChineseName:'', genusLatinName:'', genusChineseName:'', familyLatinName:'', familyChineseName:'', orderLatinName:'', orderChineseName:'' },
  preservationType:[], preservationTypeRemark:'',
  fieldNotes:''
});

const fungiRules = reactive({
  organization: [
    { required: true, message: '请输入所属单位', trigger: 'blur' }
  ],
  team: [
    { required: true, message: '请选择所属团队', trigger: 'change' }
  ],
  project: [
    { required: true, message: '请选择所属项目', trigger: 'change' }
  ],
  entryType: [
    { required: true, message: '请选择标本类型', trigger: 'change' }
  ],
  collector: [
    { required: true, message: '请输入采集人', trigger: 'blur' }
  ],
  collectionNumber: [
    { required: true, message: '请输入采集号', trigger: 'blur' }
  ],
  collectionDate: [
    { required: true, message: '请选择采集日期', trigger: 'change' }
  ]
});
const selectedEntryType = ref('fungi-collect');
const selectedTemplate = ref('');
const identificationMethods = ref([]);

const handleEntryTypeChange = (value) => {
  if (value === 'use-previous') {
    const prevRecord = fungiRecords.value.length > 0 ? fungiRecords.value[0] : null;
    if (prevRecord) {
      Object.keys(formData).forEach(key => {
        if (typeof formData[key] === 'object' && formData[key] !== null) {
          Object.keys(formData[key]).forEach(subKey => {
            formData[key][subKey] = prevRecord[key]?.[subKey] || '';
          });
        } else {
          formData[key] = prevRecord[key] || '';
        }
      });
      ElMessage.success('已自动填充上一条记录内容');
    } else {
      ElMessage.warning('暂无历史记录');
    }
    selectedEntryType.value = 'fungi-collect';
  }
};

const getPinyinInitials = (name) => {
  const pinyinMap = {
    '赵': 'Z', '钱': 'Q', '孙': 'S', '李': 'L', '周': 'Z', '吴': 'W', '郑': 'Z', '王': 'W',
    '冯': 'F', '陈': 'C', '褚': 'C', '卫': 'W', '蒋': 'J', '沈': 'S', '韩': 'H', '杨': 'Y',
    '朱': 'Z', '秦': 'Q', '尤': 'Y', '许': 'X', '何': 'H', '吕': 'L', '施': 'S', '张': 'Z',
    '孔': 'K', '曹': 'C', '严': 'Y', '华': 'H', '金': 'J', '魏': 'W', '陶': 'T', '姜': 'J',
    '戚': 'Q', '谢': 'X', '邹': 'Z', '喻': 'Y', '柏': 'B', '水': 'S', '窦': 'D', '章': 'Z',
    '云': 'Y', '苏': 'S', '潘': 'P', '葛': 'G', '奚': 'X', '范': 'F', '彭': 'P', '郎': 'L',
    '鲁': 'L', '韦': 'W', '昌': 'C', '马': 'M', '苗': 'M', '凤': 'F', '花': 'H', '方': 'F',
    '俞': 'Y', '任': 'R', '袁': 'Y', '柳': 'L', '酆': 'F', '鲍': 'B', '史': 'S', '唐': 'T',
    '费': 'F', '廉': 'L', '岑': 'C', '薛': 'X', '雷': 'L', '贺': 'H', '倪': 'N', '汤': 'T',
    '滕': 'T', '殷': 'Y', '罗': 'L', '毕': 'B', '郝': 'H', '邬': 'W', '安': 'A', '常': 'C',
    '乐': 'L', '于': 'Y', '时': 'S', '傅': 'F', '皮': 'P', '卞': 'B', '齐': 'Q', '康': 'K',
    '伍': 'W', '余': 'Y', '元': 'Y', '卜': 'B', '顾': 'G', '孟': 'M', '平': 'P', '黄': 'H',
    '和': 'H', '穆': 'M', '萧': 'X', '尹': 'Y', '姚': 'Y', '邵': 'S', '湛': 'Z', '汪': 'W',
    '祁': 'Q', '毛': 'M', '禹': 'Y', '狄': 'D', '米': 'M', '贝': 'B', '明': 'M', '臧': 'Z',
    '计': 'J', '伏': 'F', '成': 'C', '戴': 'D', '谈': 'T', '宋': 'S', '茅': 'M', '庞': 'P',
    '熊': 'X', '纪': 'J', '舒': 'S', '屈': 'Q', '项': 'X', '祝': 'Z', '董': 'D', '梁': 'L',
    '杜': 'D', '阮': 'R', '蓝': 'L', '闵': 'M', '席': 'X', '季': 'J', '麻': 'M', '强': 'Q',
    '贾': 'J', '路': 'L', '娄': 'L', '危': 'W', '江': 'J', '童': 'T', '颜': 'Y', '郭': 'G',
    '梅': 'M', '盛': 'S', '林': 'L', '刁': 'D', '钟': 'Z', '徐': 'X', '邱': 'Q', '骆': 'L',
    '高': 'G', '夏': 'X', '蔡': 'C', '田': 'T', '樊': 'F', '胡': 'H', '凌': 'L', '霍': 'H',
    '虞': 'Y', '万': 'W', '支': 'Z', '柯': 'K', '昝': 'Z', '管': 'G', '卢': 'L', '莫': 'M',
    '经': 'J', '房': 'F', '裘': 'Q', '缪': 'M', '干': 'G', '解': 'X', '应': 'Y', '宗': 'Z',
    '丁': 'D', '宣': 'X', '贲': 'B', '邓': 'D', '郁': 'Y', '单': 'S', '杭': 'H', '洪': 'H',
    '包': 'B', '诸': 'Z', '左': 'Z', '石': 'S', '崔': 'C', '吉': 'J', '钮': 'N', '龚': 'G',
    '程': 'C', '嵇': 'J', '邢': 'X', '滑': 'H', '裴': 'P', '陆': 'L', '荣': 'R', '翁': 'W',
    '荀': 'X', '羊': 'Y', '於': 'Y', '惠': 'H', '甄': 'Z', '麹': 'Q', '家': 'J', '封': 'F',
    '芮': 'R', '羿': 'Y', '储': 'C', '靳': 'J', '汲': 'J', '邴': 'B', '糜': 'M', '松': 'S',
    '井': 'J', '段': 'D', '富': 'F', '巫': 'W', '乌': 'W', '焦': 'J', '巴': 'B', '弓': 'G',
    '牧': 'M', '隗': 'W', '山': 'S', '谷': 'G', '车': 'C', '侯': 'H', '宓': 'M', '蓬': 'P',
    '全': 'Q', '郗': 'X', '班': 'B', '仰': 'Y', '秋': 'Q', '仲': 'Z', '伊': 'Y', '宫': 'G',
    '宁': 'N', '仇': 'Q', '栾': 'L', '暴': 'B', '甘': 'G', '钭': 'D', '厉': 'L', '戎': 'R',
    '祖': 'Z', '武': 'W', '符': 'F', '刘': 'L', '景': 'J', '詹': 'Z', '束': 'S', '龙': 'L',
    '叶': 'Y', '幸': 'X', '司': 'S', '韶': 'S', '郜': 'G', '黎': 'L', '蓟': 'J', '薄': 'B',
    '印': 'Y', '宿': 'S', '白': 'B', '怀': 'H', '蒲': 'P', '邰': 'T', '从': 'C', '鄂': 'E',
    '索': 'S', '咸': 'X', '籍': 'J', '赖': 'L', '卓': 'Z', '蔺': 'L', '屠': 'T', '蒙': 'M',
    '池': 'C', '乔': 'Q', '阴': 'Y', '郁': 'Y', '胥': 'X', '能': 'N', '苍': 'C', '双': 'S',
    '闻': 'W', '莘': 'S', '党': 'D', '翟': 'Z', '谭': 'T', '贡': 'G', '劳': 'L', '逄': 'P',
    '姬': 'J', '申': 'S', '扶': 'F', '堵': 'D', '冉': 'R', '宰': 'Z', '郦': 'L', '雍': 'Y',
    '却': 'Q', '璩': 'Q', '桑': 'S', '桂': 'G', '濮': 'P', '牛': 'N', '寿': 'S', '通': 'T',
    '边': 'B', '扈': 'H', '燕': 'Y', '冀': 'J', '浦': 'P', '尚': 'S', '农': 'N', '温': 'W',
    '别': 'B', '庄': 'Z', '晏': 'Y', '柴': 'C', '瞿': 'Q', '阎': 'Y', '充': 'C', '慕': 'M',
    '连': 'L', '茹': 'R', '习': 'X', '宦': 'H', '艾': 'A', '鱼': 'Y', '容': 'R', '向': 'X',
    '古': 'G', '易': 'Y', '慎': 'S', '戈': 'G', '廖': 'L', '庾': 'Y', '终': 'Z', '暨': 'J',
    '居': 'J', '衡': 'H', '步': 'B', '都': 'D', '耿': 'G', '满': 'M', '弘': 'H', '匡': 'K',
    '国': 'G', '文': 'W', '寇': 'K', '广': 'G', '禄': 'L', '阙': 'Q', '东': 'D', '欧': 'O',
    '殳': 'S', '沃': 'W', '利': 'L', '蔚': 'W', '越': 'Y', '夔': 'K', '隆': 'L', '师': 'S',
    '巩': 'G', '厍': 'S', '聂': 'N', '晁': 'C', '勾': 'G', '敖': 'A', '融': 'R', '冷': 'L',
    '訾': 'Z', '辛': 'X', '阚': 'K', '那': 'N', '简': 'J', '饶': 'R', '空': 'K', '曾': 'Z',
    '毋': 'W', '沙': 'S', '乜': 'M', '养': 'Y', '鞠': 'J', '须': 'X', '丰': 'F', '巢': 'C',
    '关': 'G', '蒯': 'K', '相': 'X', '查': 'C', '后': 'H', '荆': 'J', '红': 'H', '游': 'Y',
    '竺': 'Z', '权': 'Q', '逯': 'L', '盖': 'G', '益': 'Y', '桓': 'H', '公': 'G', '万俟': 'MQ',
    '司马': 'SM', '上官': 'SG', '欧阳': 'OY', '夏侯': 'XH', '诸葛': 'ZG', '闻人': 'WR',
    '东方': 'DF', '赫连': 'HL', '皇甫': 'HF', '尉迟': 'YC', '公羊': 'GY', '澹台': 'DT',
    '公冶': 'GY', '宗政': 'ZZ', '濮阳': 'PY', '淳于': 'CY', '单于': 'CY', '太叔': 'TS',
    '申屠': 'ST', '公孙': 'GS', '仲孙': 'ZS', '轩辕': 'XY', '令狐': 'LH', '钟离': 'ZL',
    '宇文': 'YW', '长孙': 'ZS', '慕容': 'MR', '鲜于': 'XY', '闾丘': 'LQ', '司徒': 'ST',
    '司空': 'SK', '亓官': 'QG', '司寇': 'SK', '仉督': 'ZD', '子车': 'ZC', '颛孙': 'ZS',
    '端木': 'DM', '巫马': 'WM', '公西': 'GX', '漆雕': 'QD', '乐正': 'LZ', '壤驷': 'RS',
    '公良': 'GL', '拓跋': 'TB', '夹谷': 'JG', '宰父': 'ZF', '谷梁': 'GL', '段干': 'DG',
    '百里': 'BL', '东郭': 'DG', '南门': 'NM', '呼延': 'HY', '归海': 'GH', '羊舌': 'YS',
    '微生': 'WS', '梁丘': 'LQ', '左丘': 'ZQ', '东门': 'DM', '西门': 'XM', '南宫': 'NG'
  };
  
  let initials = '';
  for (let i = 0; i < name.length && i < 3; i++) {
    const char = name[i];
    if (pinyinMap[char]) {
      initials += pinyinMap[char];
    } else if (/[a-zA-Z]/.test(char)) {
      initials += char.toUpperCase();
    } else {
      initials += 'X';
    }
  }
  return initials || 'X';
};

const generateCollectionNumber = () => {
  const collector = formData.collector.trim();
  if (!collector) return;
  
  const initials = getPinyinInitials(collector);
  
  let currentNum = '';
  if (formData.collectionNumber) {
    const numMatch = formData.collectionNumber.match(/(\d+)$/);
    if (numMatch) {
      currentNum = numMatch[1];
    }
  }
  
  if (currentNum) {
    formData.collectionNumber = `${initials}${currentNum}`;
  } else {
    const regex = new RegExp(`^${initials}(\\d+)$`);
    let maxNum = 0;
    
    fungiRecords.value.forEach(record => {
      const match = record.collectionNumber?.match(regex);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) {
          maxNum = num;
        }
      }
    });
    
    const newNum = maxNum + 1;
    formData.collectionNumber = `${initials}${String(newNum).padStart(4, '0')}`;
  }
};

const generateStrainCollectionNumber = () => {
  const collector = strainData.collector.trim();
  if (!collector) return;
  
  const initials = getPinyinInitials(collector);
  
  let currentNum = '';
  if (strainData.collectionNumber) {
    const numMatch = strainData.collectionNumber.match(/(\d+)$/);
    if (numMatch) {
      currentNum = numMatch[1];
    }
  }
  
  if (currentNum) {
    strainData.collectionNumber = `${initials}${currentNum}`;
  } else {
    const regex = new RegExp(`^${initials}(\\d+)$`);
    let maxNum = 0;
    
    strainRecords.value.forEach(record => {
      const match = record.collectionNumber?.match(regex);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) {
          maxNum = num;
        }
      }
    });
    
    const newNum = maxNum + 1;
    strainData.collectionNumber = `${initials}${String(newNum).padStart(4, '0')}`;
  }
};

const checkLoginAndFillInfo = () => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    try {
      const user = JSON.parse(userInfo);
      formData.collector = user.name || user.username || '';
      formData.team = user.team || '真菌多样性研究组';
      formData.project = user.project || '中国真菌资源多样性调查';
    } catch (e) {
      console.error('解析用户信息失败', e);
    }
  }
};
checkLoginAndFillInfo();

const lichenFormRef = ref(null);
const lichenRecognizedInfo = ref(null);
const lichenRules = reactive({
  organization: [
    { required: true, message: '请输入所属单位', trigger: 'blur' }
  ],
  team: [
    { required: true, message: '请选择所属团队', trigger: 'change' }
  ],
  project: [
    { required: true, message: '请选择所属项目', trigger: 'change' }
  ],
  collector: [
    { required: true, message: '请输入采集人', trigger: 'blur' }
  ],
  collectionNumber: [
    { required: true, message: '请输入采集号', trigger: 'blur' }
  ],
  collectionDate: [
    { required: true, message: '请选择采集日期', trigger: 'change' }
  ]
});
const lichenData = reactive({
  organization:'', team:'', project:'',
  chineseName:'', latinName:'', collector:'', collectionDate:'', collectionNumber:'',
  longitude:'', latitude:'', altitude:'',
  country:'', province:'', city:'', district:'', town:'', location:'',
  habitat:'', habitatRemark:'',
  remarks:''
});

const strainFormRef = ref(null);
const strainRecognizedInfo = ref(null);
const strainRules = reactive({
  organization: [
    { required: true, message: '请输入所属单位', trigger: 'blur' }
  ],
  team: [
    { required: true, message: '请选择所属团队', trigger: 'change' }
  ],
  project: [
    { required: true, message: '请选择所属项目', trigger: 'change' }
  ],
  collector: [
    { required: true, message: '请输入采集人', trigger: 'blur' }
  ],
  collectionNumber: [
    { required: true, message: '请输入采集号', trigger: 'blur' }
  ],
  latinName: [
    { required: true, message: '请输入拉丁学名', trigger: 'blur' }
  ],
  collectionDate: [
    { required: true, message: '请选择采集日期', trigger: 'change' }
  ],
  mediumType: [
    { required: true, message: '请输入培养基类型', trigger: 'blur' }
  ]
});
const strainData = reactive({
  organization:'', team:'', project:'',
  collector:'', collectionNumber:'', latinName:'', collectionDate:'',
  longitude:'', latitude:'', altitude:'',
  country:'', province:'', city:'', district:'', town:'', location:'',
  mediumType:'', mediumFormula:'', cultureTemp:'', preservationType:'', preservationTypeRemark:'', preservationMethod:'', preservationMethodRemark:'', physicalStatus:'', physicalStatusRemark:'', remarks:''
});

const ampliconFormRef = ref(null);
const ampliconRecognizedInfo = ref(null);
const ampliconRules = reactive({
  dataSource: [
    { required: true, message: '请选择数据来源', trigger: 'change' }
  ],
  sampleNo: [
    { required: true, message: '请输入样品编号', trigger: 'blur' }
  ],
  asvNo: [
    { required: true, message: '请输入ASV编号', trigger: 'blur' }
  ],
  speciesName: [
    { required: true, message: '请输入物种名', trigger: 'blur' }
  ]
});
const ampliconData = reactive({
  dataSource:'', sampleType:'', collector:'', sampleNo:'', asvNo:'',
  collectTime:'', country:'', province:'', city:'', district:'', location:'',
  longitude:'', latitude:'', altitude:'', habitat:'', speciesName:'',
  genusLatin:'', genusChinese:'', familyLatin:'', familyChinese:'',
  orderLatin:'', orderChinese:'', classLatin:'', classChinese:'',
  phylumLatin:'', phylumChinese:'', kingdomLatin:'', kingdomChinese:'',
  its1Sequence:'', its2Sequence:'', itsSequence:'', remarks:''
});



const openForm = (type) => {
  currentFormType.value = type;
  editingRecord.value = null;
  resetForm(type);
  showForm.value = true;
};
const goBack = () => {
  showForm.value = false;
  editingRecord.value = null;
};
const editRecord = (type, record) => {
  currentFormType.value = type;
  editingRecord.value = record;
  if (type === 'fungi') {
    Object.assign(formData, record);
  } else if (type === 'lichen') {
    Object.assign(lichenData, record);
  } else if (type === 'strain') {
    Object.assign(strainData, record);
  } else if (type === 'amplicon') {
    Object.assign(ampliconData, record);
  }
  showForm.value = true;
};
const deleteRecord = (type, record) => {
  ElMessageBox.confirm('确认删除此记录？', '提示', {
    confirmButtonText:'确认',
    cancelButtonText:'取消',
    type:'warning'
  }).then(() => {
    const records = type === 'fungi' ? fungiRecords : type === 'lichen' ? lichenRecords : type === 'strain' ? strainRecords : ampliconRecords;
    const index = records.value.findIndex(r => r.id === record.id);
    if (index > -1) {
      records.value.splice(index, 1);
      ElMessage.success('删除成功');
    }
  }).catch(() => {});
};

const handleFungiMultiUploadChange = (file, fileList) => {
  if (fileList.length === 1) {
    const reader = new FileReader();
    reader.onload = (e) => {
      ElMessage.success('图片上传成功，正在识别地理信息...');
      setTimeout(() => {
        formData.longitude = '120.08';
        formData.latitude = '30.30';
        formData.altitude = '15';
        recognizedInfo.value = {
          longitude: '120.08',
          latitude: '30.30',
          altitude: '15'
        };
        ElMessage.success('已自动识别并填充经度、纬度、海拔信息');
        setTimeout(() => {
          reverseGeocode();
        }, 500);
      }, 1500);
    };
    reader.readAsDataURL(file.raw);
  }
};
const handleFungiPhotoRemove = (file, fileList) => {
  if (fileList.length === 0) {
    recognizedInfo.value = null;
  }
};
const reverseGeocode = () => {
  const lng = formData.longitude;
  const lat = formData.latitude;
  if (lng && lat && !isNaN(parseFloat(lng)) && !isNaN(parseFloat(lat))) {
    ElMessage.info('正在根据经纬度逆编码地址...');
    setTimeout(() => {
      const mockAddresses = [
        { country: '中国', province: '浙江省', city: '杭州市', district: '西湖区', town: '西湖街道' },
        { country: '中国', province: '云南省', city: '昆明市', district: '五华区', town: '华山街道' },
        { country: '中国', province: '四川省', city: '成都市', district: '锦江区', town: '春熙路街道' },
        { country: '中国', province: '西藏自治区', city: '拉萨市', district: '城关区', town: '纳金街道' },
        { country: '中国', province: '贵州省', city: '贵阳市', district: '云岩区', town: '中华北路街道' }
      ];
      const randomAddr = mockAddresses[Math.floor(Math.random() * mockAddresses.length)];
      formData.country = randomAddr.country;
      formData.province = randomAddr.province;
      formData.city = randomAddr.city;
      formData.district = randomAddr.district;
      formData.town = randomAddr.town;
      ElMessage.success('地址信息已自动填充');
    }, 1000);
  }
};
const reverseGeocodeStrain = () => {
  const lng = strainData.longitude;
  const lat = strainData.latitude;
  if (lng && lat && !isNaN(parseFloat(lng)) && !isNaN(parseFloat(lat))) {
    ElMessage.info('正在根据经纬度逆编码地址...');
    setTimeout(() => {
      const mockAddresses = [
        { country: '中国', province: '浙江省', city: '杭州市', district: '西湖区', town: '西湖街道' },
        { country: '中国', province: '云南省', city: '昆明市', district: '五华区', town: '华山街道' },
        { country: '中国', province: '四川省', city: '成都市', district: '锦江区', town: '春熙路街道' },
        { country: '中国', province: '西藏自治区', city: '拉萨市', district: '城关区', town: '纳金街道' },
        { country: '中国', province: '贵州省', city: '贵阳市', district: '云岩区', town: '中华北路街道' }
      ];
      const randomAddr = mockAddresses[Math.floor(Math.random() * mockAddresses.length)];
      strainData.country = randomAddr.country;
      strainData.province = randomAddr.province;
      strainData.city = randomAddr.city;
      strainData.district = randomAddr.district;
      strainData.town = randomAddr.town;
      ElMessage.success('地址信息已自动填充');
    }, 1000);
  }
};
const recognizeFirstImage = () => {
  if (fungiImageFileList.value.length > 0) {
    ElMessage.info('正在重新识别第一张图片信息...');
    setTimeout(() => {
      formData.longitude = '120.08';
      formData.latitude = '30.30';
      formData.altitude = '15';
      recognizedInfo.value = {
        longitude: '120.08',
        latitude: '30.30',
        altitude: '15'
      };
      ElMessage.success('图片信息已识别并自动填充');
      setTimeout(() => {
        reverseGeocode();
      }, 500);
    }, 1500);
  } else {
    ElMessage.warning('请先上传图片');
  }
};
const applyTemplate = (template) => {
  if (template === 'basidiomycota') {
    formData.cap = '菌盖呈圆形或近圆形，表面光滑或具鳞片';
    formData.gills = '菌褶离生或弯生，颜色多样';
    formData.stem = '菌柄中生或偏生，实心或中空';
    formData.smell = '具真菌特有的气味';
    formData.taste = '味道描述';
  } else if (template === 'ascomycota') {
    formData.cap = '子囊果形态多样，如盘状、杯状、棒状等';
    formData.gills = '子囊层位于子囊果表面';
    formData.stem = '子囊果通常具柄或无柄';
    formData.smell = '具真菌特有的气味';
    formData.taste = '味道描述';
  } else if (template === 'boletus') {
    formData.cap = '菌盖呈半球形或垫状，表面常具绒毛或鳞片';
    formData.gills = '菌管层，管口颜色多样';
    formData.stem = '菌柄粗壮，常具网纹';
    formData.smell = '具牛肝菌特有的气味';
    formData.taste = '味道描述';
  } else if (template === 'custom') {
    formData.cap = '';
    formData.gills = '';
    formData.stem = '';
    formData.smell = '';
    formData.taste = '';
  }
  ElMessage.success('描述模板已应用');
};
const generateLichenCollectionNumber = () => {
  const projectCode = lichenData.project;
  if (!projectCode) return;
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const existingRecords = lichenRecords.value.filter(r => r.collectionNumber?.startsWith(projectCode));
  const maxNum = existingRecords.length > 0 
    ? Math.max(...existingRecords.map(r => {
        const match = r.collectionNumber?.match(/\d{4}$/);
        return match ? parseInt(match[0]) : 0;
      }))
    : 0;
  const nextNum = String(maxNum + 1).padStart(4, '0');
  lichenData.collectionNumber = `${projectCode}-${year}${month}-${nextNum}`;
};
const reverseGeocodeLichen = () => {
  const lng = lichenData.longitude;
  const lat = lichenData.latitude;
  if (lng && lat && !isNaN(parseFloat(lng)) && !isNaN(parseFloat(lat))) {
    ElMessage.info('正在根据经纬度逆编码地址...');
    setTimeout(() => {
      const mockAddresses = [
        { country: '中国', province: '浙江省', city: '杭州市', district: '西湖区', town: '西湖街道' },
        { country: '中国', province: '云南省', city: '昆明市', district: '五华区', town: '华山街道' },
        { country: '中国', province: '四川省', city: '成都市', district: '锦江区', town: '春熙路街道' },
        { country: '中国', province: '西藏自治区', city: '拉萨市', district: '城关区', town: '纳金街道' },
        { country: '中国', province: '贵州省', city: '贵阳市', district: '云岩区', town: '中华北路街道' }
      ];
      const randomAddr = mockAddresses[Math.floor(Math.random() * mockAddresses.length)];
      lichenData.country = randomAddr.country;
      lichenData.province = randomAddr.province;
      lichenData.city = randomAddr.city;
      lichenData.district = randomAddr.district;
      lichenData.town = randomAddr.town;
      ElMessage.success('地址信息已自动填充');
    }, 1000);
  }
};
const handleLichenMultiUploadChange = (file, fileList) => {
  if (fileList.length === 1) {
    const reader = new FileReader();
    reader.onload = (e) => {
      ElMessage.success('图片上传成功，正在识别地理信息...');
      setTimeout(() => {
        lichenData.longitude = '120.08';
        lichenData.latitude = '30.30';
        lichenData.altitude = '15';
        lichenRecognizedInfo.value = {
          longitude: '120.08',
          latitude: '30.30',
          altitude: '15'
        };
        ElMessage.success('已自动识别并填充经度、纬度、海拔信息');
        setTimeout(() => {
          reverseGeocodeLichen();
        }, 500);
      }, 1500);
    };
    reader.readAsDataURL(file.raw);
  }
};
const clearLichenImage = () => {
  lichenUploadedImage.value = '';
  lichenRecognizedInfo.value = null;
  ElMessage.info('已清除图片');
};
const recognizeLichenImage = () => {
  ElMessage.info('正在识别图片信息...');
  setTimeout(() => {
    lichenData.longitude = '120.08';
    lichenData.latitude = '30.30';
    lichenData.altitude = '15';
    lichenRecognizedInfo.value = {
      longitude: '120.08',
      latitude: '30.30',
      altitude: '15'
    };
    ElMessage.success('图片信息已识别并自动填充');
  }, 1500);
};
const handleStrainUploadChange = (file) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    strainUploadedImage.value = e.target.result;
    ElMessage.success('图片上传成功');
  };
  reader.readAsDataURL(file.raw);
};
const handleStrainMultiUploadChange = (file, fileList) => {
  if (fileList.length === 1) {
    const reader = new FileReader();
    reader.onload = (e) => {
      ElMessage.success('图片上传成功，正在识别地理信息...');
      setTimeout(() => {
        strainData.longitude = '120.08';
        strainData.latitude = '30.30';
        strainData.altitude = '15';
        strainRecognizedInfo.value = {
          longitude: '120.08',
          latitude: '30.30',
          altitude: '15'
        };
        ElMessage.success('已自动识别并填充经度、纬度、海拔信息');
        setTimeout(() => {
          reverseGeocodeStrain();
        }, 500);
      }, 1500);
    };
    reader.readAsDataURL(file.raw);
  }
};
const clearStrainImage = () => {
  strainUploadedImage.value = '';
  ElMessage.info('已清除图片');
};
const recognizeStrainImage = () => {
  ElMessage.info('正在识别图片信息...');
  setTimeout(() => {
    strainData.collectionLocation = '浙江省杭州市西湖区';
    ElMessage.success('图片信息已识别并自动填充采集地信息');
  }, 1500);
};
const handleFungiPhotosChange = (file, fileList) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    specimenImages.value.push(e.target.result);
    fungiImageFileList.value = fileList.map(f => ({
      name: f.name,
      url: f.url || (f.raw ? URL.createObjectURL(f.raw) : '')
    }));
  };
  reader.readAsDataURL(file.raw);
  ElMessage.success('图片添加成功');
};

const handleLichenPhotosChange = (file, fileList) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    lichenImages.value.push(e.target.result);
    lichenImageFileList.value = fileList.map(f => ({
      name: f.name,
      url: f.url || (f.raw ? URL.createObjectURL(f.raw) : '')
    }));
  };
  reader.readAsDataURL(file.raw);
  ElMessage.success('图片添加成功');
};
const handleLichenPhotoRemove = (file, fileList) => {
  const index = lichenImageFileList.value.findIndex(f => f.name === file.name);
  if (index > -1) {
    lichenImages.value.splice(index, 1);
  }
  lichenImageFileList.value = fileList.map(f => ({
    name: f.name,
    url: f.url || (f.raw ? URL.createObjectURL(f.raw) : '')
  }));
  ElMessage.info('已删除图片');
};

const handleStrainPhotosChange = (file, fileList) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    strainImages.value.push(e.target.result);
    strainImageFileList.value = fileList.map(f => ({
      name: f.name,
      url: f.url || (f.raw ? URL.createObjectURL(f.raw) : '')
    }));
  };
  reader.readAsDataURL(file.raw);
  ElMessage.success('图片添加成功');
};
const handleStrainPhotoRemove = (file, fileList) => {
  const index = strainImageFileList.value.findIndex(f => f.name === file.name);
  if (index > -1) {
    strainImages.value.splice(index, 1);
  }
  strainImageFileList.value = fileList.map(f => ({
    name: f.name,
    url: f.url || (f.raw ? URL.createObjectURL(f.raw) : '')
  }));
  ElMessage.info('已删除图片');
};
const removeStrainImage = (index) => {
  strainImages.value.splice(index,1);
  ElMessage.info('已删除图片');
};

const submitForm = (type) => {
  if (editingRecord.value) {
    ElMessage.success('数据更新成功');
  } else {
    const records = type === 'fungi' ? fungiRecords : type === 'lichen' ? lichenRecords : type === 'strain' ? strainRecords : ampliconRecords;
    const newRecord = {
      id: records.value.length + 1,
      ...(type === 'fungi' ? {
        chineseName: formData.scientificName || '新记录', latinName: 'Unknown species', collector: formData.collector,
        collectDate: formData.collectionDate || new Date().toISOString().split('T')[0], location: formData.location
      } : type === 'lichen' ? {
        collectionNumber: lichenData.collectionNumber, chineseName: lichenData.chineseName, latinName: lichenData.latinName,
        collector: lichenData.collector, location: lichenData.location
      } : type === 'strain' ? {
        strainNo: strainData.collectionNumber, chineseName: strainData.latinName, genusName: strainData.latinName,
        speciesEpithet: strainData.latinName, mediumName: strainData.mediumType
      } : {
        dataSource: ampliconData.dataSource, sampleType: ampliconData.sampleType, collector: ampliconData.collector,
        sampleNo: ampliconData.sampleNo, asvNo: ampliconData.asvNo, collectTime: ampliconData.collectTime,
        country: ampliconData.country, province: ampliconData.province, city: ampliconData.city,
        district: ampliconData.district, location: ampliconData.location, longitude: ampliconData.longitude,
        latitude: ampliconData.latitude, altitude: ampliconData.altitude, habitat: ampliconData.habitat,
        speciesName: ampliconData.speciesName, genusLatin: ampliconData.genusLatin, genusChinese: ampliconData.genusChinese,
        familyLatin: ampliconData.familyLatin, familyChinese: ampliconData.familyChinese,
        orderLatin: ampliconData.orderLatin, orderChinese: ampliconData.orderChinese,
        classLatin: ampliconData.classLatin, classChinese: ampliconData.classChinese,
        phylumLatin: ampliconData.phylumLatin, phylumChinese: ampliconData.phylumChinese,
        kingdomLatin: ampliconData.kingdomLatin, kingdomChinese: ampliconData.kingdomChinese,
        its1Sequence: ampliconData.its1Sequence, its2Sequence: ampliconData.its2Sequence, itsSequence: ampliconData.itsSequence
      })
    };
    records.value.unshift(newRecord);
    ElMessage.success('数据保存成功');
  }
  showForm.value = false;
};
const submitData = (type) => {
  ElMessage.info('正在提交数据...');
  setTimeout(() => {
    ElMessage.success('数据提交成功');
    showForm.value = false;
  }, 1000);
};
const viewRecord = (type, row) => {
  router.push({
    path: '/entry-detail',
    query: { type, id: row.id }
  });
};
const resetForm = (type) => {
  if (type === 'fungi') {
    Object.keys(formData).forEach(key => {
      if (typeof formData[key] === 'object' && formData[key] !== null) {
        Object.keys(formData[key]).forEach(subKey => {
          formData[key][subKey] = '';
        });
      } else {
        formData[key] = '';
      }
    });
    specimenImages.value = [];
    uploadedImage.value = '';
  } else if (type === 'lichen') {
    Object.keys(lichenData).forEach(key => {
      lichenData[key] = '';
    });
    lichenImages.value = [];
    lichenUploadedImage.value = '';
  } else if (type === 'strain') {
    Object.keys(strainData).forEach(key => {
      strainData[key] = '';
    });
    strainImages.value = [];
    strainUploadedImage.value = '';
  } else if (type === 'amplicon') {
    Object.keys(ampliconData).forEach(key => {
      ampliconData[key] = '';
    });
    ampliconImages.value = [];
    ampliconUploadedImage.value = '';
  }
  ElMessage.info('表单已重置');
};

// 处理路由参数，直接打开对应表单
const handleRouteQuery = () => {
  const type = route.query.type;
  if (type && ['fungi', 'lichen', 'strain', 'amplicon'].includes(type)) {
    activeTab.value = type;
    showForm.value = true;
    currentFormType.value = type;
    editingRecord.value = null;
    resetForm(type);
  }
};

onMounted(() => {
  handleRouteQuery();
});

watch(() => route.query.type, () => {
  handleRouteQuery();
});
</script>
<style scoped lang="scss">
.entry-page {
  min-height:100vh;
}
.hero-section {
  position: relative;
  height: 300px;
  padding: 60px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20mushroom%20forest%20landscape%20with%20lichen%20and%20fungi%20macro%20photography%20nature%20scene%20green%20environment&image_size=landscape_16_9');
  background-size: cover;
  background-position: center;
  z-index: 0;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(0, 59, 38, 0.95) 0%, rgba(0, 107, 68, 0.4) 50%, transparent 100%);
  z-index: 1;
}
.hero-content {
  position:relative;
  max-width: 800px;
  margin:0 auto;
  text-align:center;
  z-index: 2;
}
.hero-title {
  font-size:32px;
  font-weight:700;
  margin-bottom:20px;
}
.hero-description {
  font-size:14px;
  opacity:0.95;
  line-height:1.8;
}
.section {
  padding:40px;
  background: #F8FAFC;
}
.table-view {
  background:white;
  border-radius:12px;
  padding:24px;
  box-shadow:0 4px 20px rgba(0,0,0,0.08);
}
.table-header {
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
}
.header-buttons {
  display:flex;
  gap:12px;
}
.form-grid {
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:20px;
  @media (max-width:768px) {
    grid-template-columns:1fr;
  }
}
.form-view {
  background:white;
  border-radius:12px;
  padding:32px;
  box-shadow:0 4px 20px rgba(0,0,0,0.08);
}
.form-header {
  display:flex;
  align-items:center;
  gap:16px;
  margin-bottom:32px;
  padding-bottom:20px;
  border-bottom:2px solid #f0f0f0;
}
.image-upload-section {
  margin-bottom:24px;
}
.upload-area {
  padding:20px 0;
  text-align:left;
  cursor:pointer;
  transition:all 0.3s ease;
  .el-upload {
    border: none !important;
    background: none !important;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: flex-start;
  }
  .el-upload--picture-card {
    width: 100px;
    height: 100px;
    margin: 0;
  }
  .el-upload-list--picture-card {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: flex-start;
  }
  .el-upload-list__item {
    width: 100px;
    height: 100px;
  }
  .el-upload-dragger {
    height: 146px !important;
    background-color: transparent !important;
    .el-icon {
      color: #909399 !important;
    }
  }
}
.specimen-images-section {
  margin-bottom:24px;
}
.images-grid {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:16px;
  margin-bottom:12px;
  @media (max-width:768px) {
    grid-template-columns:repeat(2,1fr);
  }
  .image-item {
    position:relative;
    aspect-ratio:1;
    border-radius:8px;
    overflow:hidden;
    box-shadow:0 2px 8px rgba(0,0,0,0.1);
    img {
      width:100%;
      height:100%;
      object-fit:cover;
    }
    .image-delete {
      position:absolute;
      top:8px;
      right:8px;
      width:28px;
      height:28px;
      border-radius:50%;
      background:rgba(0,0,0,0.5);
      display:flex;
      align-items:center;
      justify-content:center;
      color:white;
      cursor:pointer;
      transition:all 0.3s ease;
      &:hover {
        background:rgba(244,67,54,0.9);
      }
    }
  }
  .add-image-box {
    aspect-ratio:1;
    border:2px dashed #009B63;
    border-radius:8px;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    cursor:pointer;
    transition:all 0.3s ease;
    color:#009B63;
    background:rgba(0,155,99,0.05);
    &:hover {
      background:rgba(0,155,99,0.08);
      border-color:#007a4f;
    }
    p {
      margin-top:8px;
      font-size:14px;
    }
  }
}
.upload-tip {
  color:#999;
  font-size:12px;
}
.form-actions {
  display:flex;
  gap:16px;
  margin-top:32px;
  padding-top:24px;
  border-top:2px solid #f0f0f0;
  justify-content:flex-end;
}
.hidden-upload {
  display:none;
}
.pagination {
  margin-top:24px;
  justify-content:flex-end;
}
.form-control {
  width: 100%;
}
.field-hint {
  color: #999999;
  font-size: 12px;
}
.form-control .el-input__wrapper {
  width: 100%;
}
.form-control .el-date-editor {
  width: 100%;
}
.form-control .el-date-editor .el-input__wrapper {
  width: 100%;
}
</style>
