javascript
// 配置 - Google Apps Script URL (已更新)
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxVCQ--r4Ju76LpMIZ7NM2DwkaT2Aadufz6DdXofXeugslSLcAm3wkcyvmxP_7c248h1g/exec';

document.getElementById('assessmentForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('span');
    const spinner = submitBtn.querySelector('.loading-spinner');
    
    // 显示加载状态
    btnText.textContent = 'AI正在生成您的专属报告...';
    spinner.style.display = 'block';
    submitBtn.disabled = true;
    
    try {
        // 收集表单数据
        const formData = {
            name: document.getElementById('name').value,
            contact: document.getElementById('contact').value,
            gpa: document.getElementById('gpa').value,
            country: document.getElementById('country').value,
            major: document.getElementById('major').value
        };
        
        // 发送数据到Google Apps Script（后端）
        const response = await fetch(SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            // 显示AI报告
            document.getElementById('reportContent').textContent = result.aiReport;
            document.getElementById('result').style.display = 'block';
            document.getElementById('assessmentForm').reset();
            
            // 滚动到结果区域
            document.getElementById('result').scrollIntoView({ 
                behavior: 'smooth' 
            });
        } else {
            throw new Error(result.message);
        }
        
    } catch (error) {
        console.error('Error:', error);
        alert('抱歉，提交过程中出现错误。请稍后重试或直接联系我们。');
    } finally {
        // 恢复按钮状态
        btnText.textContent = '获取我的AI选校报告';
        spinner.style.display = 'none';
        submitBtn.disabled = false;
    }
});

// 简单的表单验证
document.querySelectorAll('input, select').forEach(element => {
    element.addEventListener('blur', function() {
        if (!this.value) {
            this.style.borderColor = '#e74c3c';
        } else {
            this.style.borderColor = '#2ecc71';
        }
    });
});