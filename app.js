// External app.js file - Upload this to your hosting
document.body.innerHTML = `
<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    padding: 20px;
    color: #333;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    overflow: hidden;
    backdrop-filter: blur(10px);
}

.header {
    background: linear-gradient(135deg, #2c3e50, #34495e);
    color: white;
    padding: 40px 30px;
    text-align: center;
    position: relative;
}

.header h1 {
    font-size: 2.8em;
    margin-bottom: 15px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
    background: linear-gradient(45deg, #fff, #e8f4fd);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.header p {
    font-size: 1.2em;
    opacity: 0.9;
    margin-bottom: 10px;
}

.design-credit {
    position: absolute;
    bottom: 10px;
    right: 20px;
    font-size: 0.9em;
    opacity: 0.7;
    font-style: italic;
}

.main-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    padding: 40px;
}

.section {
    background: #f8f9fa;
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    border: 2px solid transparent;
}

.section:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
    border-color: rgba(52, 152, 219, 0.3);
}

.section h3 {
    color: #2c3e50;
    font-size: 1.5em;
    margin-bottom: 20px;
    text-align: center;
    position: relative;
    padding-bottom: 10px;
}

.section h3::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 3px;
    background: linear-gradient(45deg, #3498db, #2980b9);
    border-radius: 2px;
}

.form-group {
    margin-bottom: 25px;
}

label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: #2c3e50;
    font-size: 1.1em;
}

input[type="text"], select, textarea {
    width: 100%;
    padding: 15px;
    border: 2px solid #e0e6ed;
    border-radius: 12px;
    font-size: 16px;
    transition: all 0.3s ease;
    background: white;
    font-family: inherit;
}

input[type="text"]:focus, select:focus, textarea:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
    transform: translateY(-1px);
}

input[type="file"] {
    display: none;
}

.file-upload-area {
    border: 3px dashed #3498db;
    border-radius: 15px;
    padding: 40px 20px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
    background: linear-gradient(135deg, #fff, #f8f9fa);
    position: relative;
    overflow: hidden;
}

.file-upload-area::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(45deg, transparent, rgba(52, 152, 219, 0.05), transparent);
    transform: rotate(45deg);
    transition: all 0.5s ease;
    opacity: 0;
}

.file-upload-area:hover {
    border-color: #2980b9;
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(52, 152, 219, 0.2);
}

.file-upload-area:hover::before {
    opacity: 1;
    animation: shimmer 1.5s ease-in-out infinite;
}

@keyframes shimmer {
    0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
    100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
}

.upload-icon {
    font-size: 4em;
    color: #3498db;
    margin-bottom: 15px;
    display: block;
}

.upload-text {
    font-size: 1.1em;
    color: #666;
    font-weight: 500;
}

.preview-container {
    margin-top: 20px;
}

.preview-image {
    max-width: 100%;
    max-height: 250px;
    border-radius: 12px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    transition: transform 0.3s ease;
}

.preview-image:hover {
    transform: scale(1.02);
}

.generate-btn {
    background: linear-gradient(135deg, #27ae60, #2ecc71);
    color: white;
    border: none;
    padding: 18px 30px;
    font-size: 1.2em;
    font-weight: 600;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 100%;
    margin-top: 20px;
    position: relative;
    overflow: hidden;
}

.generate-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
}

.generate-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 35px rgba(46, 204, 113, 0.4);
}

.generate-btn:hover::before {
    left: 100%;
}

.generate-btn:disabled {
    background: linear-gradient(135deg, #bdc3c7, #95a5a6);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
}

.results-section {
    grid-column: 1 / -1;
    background: #f8f9fa;
    border-radius: 20px;
    padding: 30px;
    margin-top: 30px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.results-section h3 {
    color: #2c3e50;
    font-size: 1.8em;
    margin-bottom: 25px;
    text-align: center;
}

.status-message {
    padding: 20px;
    border-radius: 12px;
    margin: 15px 0;
    font-weight: 500;
    text-align: center;
}

.status-loading {
    background: linear-gradient(135deg, #3498db, #74b9ff);
    color: white;
    animation: pulse 2s ease-in-out infinite;
}

.status-error {
    background: linear-gradient(135deg, #e74c3c, #fd79a8);
    color: white;
}

.status-success {
    background: linear-gradient(135deg, #00b894, #00cec9);
    color: white;
}

.status-warning {
    background: linear-gradient(135deg, #fdcb6e, #e17055);
    color: white;
}

@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
}

.image-result {
    margin: 25px 0;
    text-align: center;
    background: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.image-result h4 {
    color: #2c3e50;
    margin-bottom: 15px;
    font-size: 1.3em;
}

.result-image {
    max-width: 100%;
    max-height: 600px;
    border-radius: 12px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    transition: transform 0.3s ease;
    margin-bottom: 20px;
}

.result-image:hover {
    transform: scale(1.02);
}

.download-btn {
    background: linear-gradient(135deg, #00b894, #00cec9);
    color: white;
    padding: 12px 25px;
    text-decoration: none;
    border-radius: 8px;
    font-weight: 600;
    display: inline-block;
    transition: all 0.3s ease;
}

.download-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 184, 148, 0.4);
}

.footer {
    text-align: center;
    padding: 30px;
    background: linear-gradient(135deg, #2c3e50, #34495e);
    color: white;
    margin-top: 40px;
}

.footer p {
    opacity: 0.8;
    font-size: 1.1em;
}

@media (max-width: 768px) {
    .main-content {
        grid-template-columns: 1fr;
        gap: 20px;
        padding: 20px;
    }
    
    .header h1 {
        font-size: 2.2em;
    }
    
    .section {
        padding: 20px;
    }
}

.loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 20px auto;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
</style>

<div class="container">
    <div class="header">
        <h1>🎭 Trình Tạo Mô Hình Nhân Vật</h1>
        <p>Tải lên hình ảnh nhân vật để tạo mô hình collectible chuyên nghiệp</p>
        <div class="design-credit">Design by Giang10k</div>
    </div>

    <div class="main-content">
        <div class="section">
            <h3>📸 Tải Lên Hình Ảnh Nhân Vật</h3>
            <div class="form-group">
                <label for="characterImage">Hình Ảnh Nhân Vật:</label>
                <div class="file-upload-area" onclick="document.getElementById('characterImage').click()">
                    <span class="upload-icon">🎭</span>
                    <div class="upload-text">Nhấn để tải lên hoặc kéo thả hình ảnh</div>
                    <input type="file" id="characterImage" accept="image/*">
                </div>
                <div id="preview" class="preview-container"></div>
            </div>
        </div>

        <div class="section">
            <h3>⚙️ Cấu Hình</h3>

            <div class="form-group">
                <label for="figureScale">Tỷ Lệ Mô Hình:</label>
                <select id="figureScale">
                    <option value="1/7" selected>Tỷ lệ 1/7 (Tiêu chuẩn)</option>
                    <option value="1/6">Tỷ lệ 1/6 (Chi tiết)</option>
                    <option value="1/4">Tỷ lệ 1/4 (Cao cấp)</option>
                    <option value="1/8">Tỷ lệ 1/8 (Nhỏ gọn)</option>
                </select>
            </div>

            <div class="form-group">
                <label for="promptStyle">Phong Cách Scene:</label>
                <select id="promptStyle">
                    <option value="studio" selected>🎬 Studio Chuyên Nghiệp</option>
                    <option value="futuristic">🚀 Phòng Lab Tương Lai</option>
                    <option value="showroom">🏢 Showroom Cao Cấp</option>
                    <option value="workshop">🎨 Workshop Nghệ Thuật</option>
                    <option value="collector">🌟 Phòng Collector</option>
                    <option value="factory">🏭 Nhà Máy Sản Xuất</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="customPrompt">Yêu Cầu Bổ Sung:</label>
                <textarea id="customPrompt" rows="3" placeholder="Thêm yêu cầu đặc biệt hoặc phong cách mong muốn..."></textarea>
            </div>
            
            <button class="generate-btn" onclick="generateFigure()">
                🎨 Tạo Mô Hình Nhân Vật
            </button>
        </div>
    </div>

    <div class="results-section" id="resultsSection" style="display: none;">
        <h3>🎯 Kết Quả Tạo Sinh</h3>
        <div id="results"></div>
    </div>
</div>

<div class="footer">
    <p>© 2025 Trình Tạo Mô Hình Nhân Vật - Được thiết kế bởi Giang10k</p>
</div>
`;

// Hidden API key
const API_KEY = "AIzaSyC3-TlSLtRbZOvBRx4DrizmYSUL0GkNgco";

// Preview uploaded image
document.getElementById('characterImage').addEventListener('change', function(e) {
    const file = e.target.files[0];
    const preview = document.getElementById('preview');
    
    if (file) {
        if (!file.type.startsWith('image/')) {
            preview.innerHTML = '<div style="color: red; text-align: center; margin-top: 10px;">Vui lòng chọn file hình ảnh!</div>';
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `
                <div style="text-align: center; margin-top: 15px;">
                    <img src="${e.target.result}" class="preview-image" alt="Xem trước hình ảnh" 
                         style="max-width: 100%; max-height: 250px; border-radius: 12px; box-shadow: 0 8px 25px rgba(0,0,0,0.15);">
                    <p style="margin-top: 10px; color: #27ae60; font-weight: 600;">✅ Đã tải lên: ${file.name}</p>
                </div>
            `;
        };
        reader.onerror = function() {
            preview.innerHTML = '<div style="color: red; text-align: center; margin-top: 10px;">Lỗi khi đọc file!</div>';
        };
        reader.readAsDataURL(file);
    } else {
        preview.innerHTML = '';
    }
});

// Drag and drop functionality
const uploadArea = document.querySelector('.file-upload-area');

uploadArea.addEventListener('dragover', function(e) {
    e.preventDefault();
    uploadArea.style.borderColor = '#27ae60';
    uploadArea.style.backgroundColor = '#d5f4e6';
});

uploadArea.addEventListener('dragleave', function(e) {
    e.preventDefault();
    uploadArea.style.borderColor = '#3498db';
    uploadArea.style.backgroundColor = '';
});

uploadArea.addEventListener('drop', function(e) {
    e.preventDefault();
    uploadArea.style.borderColor = '#3498db';
    uploadArea.style.backgroundColor = '';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const fileInput = document.getElementById('characterImage');
        fileInput.files = files;
        fileInput.dispatchEvent(new Event('change'));
    }
});

// Convert image to base64
function imageToBase64(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]);
        reader.readAsDataURL(file);
    });
}

// Show results section
function showResults() {
    document.getElementById('resultsSection').style.display = 'block';
}

// Generate figure
async function generateFigure() {
    const characterImage = document.getElementById('characterImage').files[0];
    const figureScale = document.getElementById('figureScale').value;
    const promptStyle = document.getElementById('promptStyle').value;
    const customPrompt = document.getElementById('customPrompt').value;
    const results = document.getElementById('results');

    if (!characterImage) {
        showResults();
        results.innerHTML = '<div class="status-message status-error">Vui lòng tải lên hình ảnh nhân vật.</div>';
        return;
    }

    // Define different prompt styles
    const promptTemplates = {
        studio: `Tạo một scene studio chụp ảnh sản phẩm cao cấp dựa trên nhân vật trong hình ảnh đã tải lên: Tạo mô hình figure collectible tỷ lệ ${figureScale} chính xác theo nhân vật trong ảnh gốc. Bố cục gồm: 1) Figure chính giống hệt nhân vật trong ảnh được đặt trên đế acrylic LED phát sáng xanh, 2) Màn hình cong 4K hiển thị ZBrush với wireframe 3D của chính nhân vật này, 3) Hộp packaging Bandai premium có artwork là hình ảnh gốc của nhân vật, 4) Background là kệ trưng bày với các figure khác mờ ảo, 5) Ánh sáng studio với softbox và rim lighting, 6) Reflection trên bề mặt bàn kính. Quan trọng: Figure phải giống hệt nhân vật trong ảnh upload về trang phục, tóc, tư thế, màu sắc. Style: Hyperrealistic product photography, cinematic lighting, 8K detail.`,
        
        futuristic: `Thiết kế một phòng lab tương lai tạo ra figure của nhân vật cụ thể trong ảnh đã upload: Mô hình ${figureScale} phải là bản sao chính xác của nhân vật trong hình ảnh gốc. Scene bao gồm: 1) Figure trên platform holographic phát sáng, giống hệt nhân vật trong ảnh về mọi chi tiết, 2) Multiple monitors hiển thị 3D workflow từ concept đến production của chính nhân vật này, 3) Robotic arm đang assembly figure có cùng trang phục và đặc điểm, 4) Packaging design station với mockups sử dụng artwork từ ảnh gốc, 5) Background là glass walls với city skyline, 6) Neon accent lighting màu cyan và purple, 7) Floating UI elements hiển thị thông tin của nhân vật. Quan trọng: Nhân vật phải hoàn toàn giống ảnh gốc. Style: Sci-fi concept art, volumetric lighting, ultra-detailed.`,
        
        showroom: `Tạo một luxury showroom trưng bày figure của nhân vật trong ảnh đã tải lên: Setup trong không gian showroom cao cấp với ${figureScale} figure là bản sao chính xác của nhân vật trong ảnh gốc làm centerpiece. Composition: 1) Figure phải giống hệt nhân vật trong ảnh về trang phục, tóc, tư thế trên pedestal marble với spotlight, 2) Large OLED display wall showing 360° rotation của chính figure này và making-of, 3) Elegant packaging display có certificate of authenticity và artwork từ ảnh gốc, 4) Background là curved white walls với subtle brand logos, 5) Other premium figures trong glass cases, 6) Professional museum lighting, 7) Polished concrete floors với reflections. Quan trọng: Figure phải trung thành 100% với nhân vật trong ảnh upload. Style: Architectural photography, clean minimalism, premium branding.`,
        
        workshop: `Dựng scene trong workshop của artist figure đang tạo ra nhân vật từ ảnh đã upload: Không gian sáng tạo artistic với figure ${figureScale} vừa hoàn thành giống hệt nhân vật trong ảnh gốc. Elements: 1) Figure trên wooden workbench phải có cùng trang phục, tóc, đặc điểm với nhân vật trong ảnh upload, 2) Dual monitors showing Blender + ZBrush workflow của chính nhân vật này, 3) Hand-painted packaging prototype sử dụng artwork từ ảnh gốc, 4) Background shelves với reference materials, concept arts từ ảnh gốc, paint bottles, 5) Large window với natural lighting, 6) Work-in-progress figures của cùng nhân vật, 7) Artist's sketches của nhân vật scattered around. Quan trọng: Figure và mọi reference phải dựa trên ảnh gốc. Style: Warm natural lighting, cozy workshop aesthetic, artistic chaos organized.`,
        
        collector: `Thiết kế ultimate collector's room cho fan của nhân vật trong ảnh đã upload: Phòng trưng bày figure của collector hardcore với piece ${figureScale} của nhân vật từ ảnh gốc làm crown jewel. Setup: 1) Figure trong custom acrylic case phải giống hệt nhân vật trong ảnh về mọi chi tiết với color-changing LED base, 2) Triple monitor setup showing database/3D viewer/community forum về nhân vật này, 3) Limited edition packaging trong frame treo tường có artwork từ ảnh gốc, 4) Background là entire wall of detolf cases với figures của cùng series/character, 5) RGB strip lighting, 6) Gaming chair + mechanical keyboard setup, 7) Posters và merchandise của nhân vật everywhere. Quan trọng: Tất cả phải liên quan đến nhân vật trong ảnh upload. Style: Otaku culture paradise, vibrant RGB lighting, organized chaos.`,
        
        factory: `Tạo scene production facility đang sản xuất figure của nhân vật trong ảnh đã upload: Modern factory floor với ${figureScale} figure của chính nhân vật từ ảnh gốc trong quality control station. Scene: 1) Figure trên conveyor belt inspection station phải giống hệt nhân vật trong ảnh về trang phục và đặc điểm, 2) Quality control monitors hiển thị 3D scans so với original artwork từ ảnh upload, 3) Packaging line với automated assembly sử dụng artwork từ ảnh gốc, 4) Background là production floor với injection molding machines, 5) Clean room lighting với white/blue tones, 6) Engineers trong white coats checking quality của figure này, 7) Stacks of finished products có packaging artwork từ ảnh gốc. Quan trọng: Figure và packaging phải dựa 100% trên ảnh gốc. Style: Industrial documentary, clean production environment, technical precision.`
    };

    const prompt = promptTemplates[promptStyle] + (customPrompt ? ` ${customPrompt}` : '');

    showResults();
    results.innerHTML = `
        <div class="status-message status-loading">
            <div class="loading-spinner"></div>
            Đang tạo mô hình với phong cách ${document.getElementById('promptStyle').selectedOptions[0].text}... Vui lòng đợi.
        </div>
    `;

    try {
        const characterBase64 = await imageToBase64(characterImage);

        const requestData = {
            contents: [{
                role: "user",
                parts: [
                    { text: prompt },
                    {
                        inline_data: {
                            mime_type: characterImage.type,
                            data: characterBase64
                        }
                    }
                ]
            }],
            generationConfig: {
                responseModalities: ["IMAGE"]
            }
        };

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestData)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Lỗi API: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        
        let resultImages = [];

        if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) {
            for (const part of data.candidates[0].content.parts) {
                if (part.inline_data && part.inline_data.data) {
                    const mimeType = part.inline_data.mime_type || 'image/png';
                    resultImages.push(`data:${mimeType};base64,${part.inline_data.data}`);
                } else if (part.inlineData && part.inlineData.data) {
                    const mimeType = part.inlineData.mimeType || 'image/png';
                    resultImages.push(`data:${mimeType};base64,${part.inlineData.data}`);
                }
            }
        }

        // Display results
        let html = '';
        if (resultImages.length > 0) {
            resultImages.forEach((img, i) => {
                html += `
                    <div class="image-result">
                        <h4>🎨 Hình Ảnh Được Tạo ${i + 1}:</h4>
                        <img src="${img}" class="result-image" alt="Mô hình được tạo ${i + 1}">
                        <br>
                        <a href="${img}" download="mo_hinh_nhan_vat_${i + 1}.png" class="download-btn">
                            📥 Tải Xuống Hình ${i + 1}
                        </a>
                    </div>
                `;
            });
        } else {
            html += '<div class="status-message status-warning">Không có hình ảnh nào được tạo. Thử lại với cài đặt khác.</div>';
        }
        
        results.innerHTML = html;

    } catch (error) {
        results.innerHTML = `<div class="status-message status-error">Lỗi: ${error.message}</div>`;
    }
}