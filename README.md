# bulut-makine-ogrenmesi
# AWS Tabanlı E-Ticaret ve Yapay Zeka Canlı Tahmin API Mimarisi 🚀

Bu proje, modern bulut bilişim mimarilerinde sıkça kullanılan yüksek erişilebilirlik, yük dengeleme, dinamik ölçeklenme ve **Yapay Zeka / Makine Öğrenmesi Modeli Dağıtımı (ML Model Deployment)** prensiplerine uygun olarak uçtan uca AWS (Amazon Web Services) üzerinde tasarlanmış canlı bir backend altyapısıdır.

Proje Canlı Linkleri

E-Ticaret Canlı Yayın Adresi (ALB DNS): http://eticaret-load-balancer-386283612.eu-north-1.elb.amazonaws.com
E-Ticaret Ürünler API Endpoint: http://eticaret-load-balancer-386283612.eu-north-1.elb.amazonaws.com/urunler
Canlı Yapay Zeka API Sunucusu (EC2 IP): http://13.61.194.52:3000
Canlı Yapay Zeka Tahmin Endpoint (POST): http://13.61.194.52:3000/api/tahmin-et

Kullanılan Teknolojiler ve Bulut Servisleri

Uygulama ve API Katmanı:Node.js, Express Framework, JavaScript
Yapay Zeka ve Analitik Katmanı: Python 3, Scikit-learn, Joblib (Model Yükleme)
Bulut Depolama (Model Registry): AWS S3 (Simple Storage Service)
Veritabanı Katmanı:AWS RDS (Relational Database Service) - PostgreSQL (SSL Kriptolamalı)
Sunucu Altyapısı: AWS EC2 (Elastic Compute Cloud) - t3.micro Ubuntu Linux
Yüksek Erişilebilirlik: AWS Application Load Balancer (ALB) & Auto Scaling Group (ASG)
Güvenlik ve Yetkilendirme:AWS IAM (Identity and Access Management) Roles, AWS Security Groups

Sistem Mimarisi ve İşleyiş Özeti

1. Yüksek Erişilebilirlik ve Yük Dengeleme: E-ticaret ön yüz trafiği AWS Application Load Balancer (ALB) tarafından karşılanmakta ve Auto Scaling Group (ASG) mimarisiyle %70 CPU hedef eşiğine göre dinamik olarak ölçeklenmektedir (Kapasite: 1-3 sunucu).
2. Güvenli Depolama ve Veri İletimi: Eğitilen yapay zeka modeli (`akilli_model.joblib`) AWS S3 üzerinde barındırılmaktadır. Sunucu içerisine ham AWS Access/Secret Key yazılmasını engellemek amacıyla EC2 sunucusuna **AWS IAM Rolü** (`AmazonS3ReadOnlyAccess`) atanmıştır.
3. İzole Çalışma Ortamı: Ubuntu sunucusu üzerinde Linux paket çakışmalarını önlemek adına izole Python Sanal Ortamı (`myenv`) yapılandırılmıştır. Node.js `child_process` ile bu izole ortam tetiklenmektedir.
4. İlişkisel Veritabanı: İstemcilerden gelen tüm e-ticaret verileri, API ham girdileri ve yapay zeka sonuçları SSL bağlantısı şifrelenmiş AWS RDS PostgreSQL veritabanında (`analiz_tablosu`) zaman damgasıyla kalıcı olarak saklanır.

Canlı API Testi (PowerShell)

Geliştirilen yapay zeka tahmin modelini ve AWS S3 entegrasyonunu yerel terminalinizden canlı olarak test etmek için aşağıdaki komutu PowerShell üzerinde çalıştırabilirsiniz:

'''powershell
Invoke-RestMethod -Uri [http://13.61.194.52:3000/api/tahmin-et](http://13.61.194.52:3000/api/tahmin-et) -Method Post -ContentType "application/json" -Body '{"ozellik1": 4.5, "ozellik2": 2.1}'

Örnek Başarılı Sunucu Cevabı (JSON):
{
  "success": true,
  "tahmin_degeri": [1.45]
}
