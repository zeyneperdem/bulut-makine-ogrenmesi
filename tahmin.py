import sys
import json
import joblib
import boto3
import os

def main():
    try:
        # Node.js'den gelen ham veriyi alıyoruz
        input_data = json.loads(sys.argv[1])
        ozellik1 = float(input_data['ozellik1'])
        ozellik2 = float(input_data['ozellik2'])
        
        model_dosya_adi = 'akilli_model.joblib'
        bucket_adi = 'BURAYA_KENDI_S3_BUCKET_ADINI_YAZ' # <-- Varsa S3 Bucket adını yaz, yoksa böyle kalabilir.

        # Model sunucuda yoksa AWS S3'ten otomatik indirilir
        if not os.path.exists(model_dosya_adi):
            s3 = boto3.client('s3')
            s3.download_file(bucket_adi, model_dosya_adi, model_dosya_adi)

        # Model yüklenir ve tahmin üretilir
        model = joblib.load(model_dosya_adi)
        tahmin = model.predict([[ozellik1, ozellik2]])

        # Sonuç Node.js'e JSON olarak fırlatılır
        print(json.dumps({"success": True, "tahmin": tahmin.tolist()}))

    except Exception as e:
        print(json.dumps({"success": False, "error": str(e)}))

if __name__ == '__main__':
    main()
